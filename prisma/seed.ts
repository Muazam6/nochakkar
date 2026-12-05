/**
 * NoChakkar.com seed
 *
 *   npx prisma db seed
 *
 * Idempotent: safe to run repeatedly. Cities, categories and offices are
 * upserted by slug. Each seeded guide is upserted by (scopeKey, slug) and its
 * child rows (fees, documents, steps, tips, FAQs) are replaced inside a
 * transaction. Community data (votes, reports, searches) is never touched.
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { categories } from "./data/categories";
import { cities, provinceNames } from "./data/cities";
import { guides } from "./data/guides";
import { offices as baseOffices, extraOffices } from "./data/offices";
const offices = [...baseOffices, ...extraOffices];
import type { GuideSeed } from "./data/types";
import { buildSearchText } from "../src/lib/search-text";

const prisma = new PrismaClient();

async function seedCities() {
  for (const [i, c] of cities.entries()) {
    await prisma.city.upsert({
      where: { slug: c.slug },
      update: { nameEn: c.name.en, nameUr: c.name.ur, province: c.province, isCapital: !!c.isCapital, sortOrder: i },
      create: { slug: c.slug, nameEn: c.name.en, nameUr: c.name.ur, province: c.province, isCapital: !!c.isCapital, sortOrder: i },
    });
  }
  const byProvince = Object.entries(provinceNames).map(
    ([key, n]) => `${n.en}: ${cities.filter((c) => c.province === key).length}`,
  );
  console.log(`✓ ${cities.length} cities (${byProvince.join(", ")})`);
}

async function seedCategories() {
  for (const [i, c] of categories.entries()) {
    const data = {
      nameEn: c.name.en,
      nameUr: c.name.ur,
      descriptionEn: c.description.en,
      descriptionUr: c.description.ur,
      icon: c.icon,
      sortOrder: i,
    };
    await prisma.category.upsert({ where: { slug: c.slug }, update: data, create: { slug: c.slug, ...data } });
  }
  console.log(`✓ ${categories.length} categories`);
}

async function seedOffices() {
  for (const o of offices) {
    const city = o.citySlug ? await prisma.city.findUniqueOrThrow({ where: { slug: o.citySlug } }) : null;
    const data = {
      nameEn: o.name.en,
      nameUr: o.name.ur,
      addressEn: o.address.en,
      addressUr: o.address.ur,
      mapsUrl: o.mapsUrl ?? null,
      timingsEn: o.timings?.en ?? null,
      timingsUr: o.timings?.ur ?? null,
      phone: o.phone ?? null,
      website: o.website ?? null,
      cityId: city?.id ?? null,
    };
    await prisma.office.upsert({ where: { slug: o.slug }, update: data, create: { slug: o.slug, ...data } });
  }
  console.log(`✓ ${offices.length} offices`);
}

function assertGuide(g: GuideSeed) {
  const problems: string[] = [];
  if (g.scope === "NATIONAL" && g.scopeKey !== "national") problems.push("NATIONAL guides must use scopeKey 'national'");
  if (g.scope === "CITY" && (!g.citySlug || g.scopeKey !== g.citySlug)) problems.push("CITY guides need citySlug === scopeKey");
  if (g.scope === "PROVINCIAL" && (!g.province || g.scopeKey !== g.province.toLowerCase() || g.citySlug))
    problems.push("PROVINCIAL guides need province, scopeKey === province in lowercase, and no citySlug");
  if (g.fees.filter((f) => f.isHeadline).length !== 1) problems.push("exactly one headline fee required");
  const headline = g.fees.find((f) => f.isHeadline);
  if (headline && headline.amount !== g.officialFeeHeadline) problems.push("headline fee must equal officialFeeHeadline");
  if (g.agentFeeMin && g.agentFeeMax && g.agentFeeMin > g.agentFeeMax) problems.push("agentFeeMin > agentFeeMax");
  if (g.steps.length === 0 || g.documents.length === 0) problems.push("steps and documents are required");
  if (problems.length) throw new Error(`Guide "${g.scopeKey}/${g.slug}": ${problems.join("; ")}`);
}

async function seedGuide(g: GuideSeed) {
  assertGuide(g);

  const [category, city, office] = await Promise.all([
    prisma.category.findUniqueOrThrow({ where: { slug: g.categorySlug } }),
    g.citySlug ? prisma.city.findUniqueOrThrow({ where: { slug: g.citySlug } }) : Promise.resolve(null),
    g.officeSlug ? prisma.office.findUniqueOrThrow({ where: { slug: g.officeSlug } }) : Promise.resolve(null),
  ]);

  const verifiedAt = new Date(`${g.lastVerifiedAt}T00:00:00+05:00`);

  const core = {
    scope: g.scope,
    province: g.province ?? null,
    cityId: city?.id ?? null,
    categoryId: category.id,
    officeId: office?.id ?? null,
    titleEn: g.title.en,
    titleUr: g.title.ur,
    summaryEn: g.summary.en,
    summaryUr: g.summary.ur,
    estimatedTimeEn: g.estimatedTime.en,
    estimatedTimeUr: g.estimatedTime.ur,
    processingDaysMin: g.processingDaysMin ?? null,
    processingDaysMax: g.processingDaysMax ?? null,
    officialFeeHeadline: g.officialFeeHeadline,
    agentFeeMin: g.agentFeeMin ?? null,
    agentFeeMax: g.agentFeeMax ?? null,
    feeNoteEn: g.feeNote?.en ?? null,
    feeNoteUr: g.feeNote?.ur ?? null,
    paymentMethods: g.paymentMethods,
    eligibilityEn: g.eligibility?.en ?? null,
    eligibilityUr: g.eligibility?.ur ?? null,
    status: "PUBLISHED" as const,
    lastVerifiedAt: verifiedAt,
    sourceUrls: g.sourceUrls,
    editorNote: g.editorNote ?? null,
    keywords: g.keywords,
    searchText: buildSearchText({
      titleEn: g.title.en,
      titleUr: g.title.ur,
      summaryEn: g.summary.en,
      keywords: g.keywords,
      cityEn: city?.nameEn ?? null,
      cityUr: city?.nameUr ?? null,
      officeEn: office?.nameEn ?? null,
      categoryEn: category.nameEn,
    }),
  };

  await prisma.$transaction(async (tx) => {
    const guide = await tx.guide.upsert({
      where: { scopeKey_slug: { scopeKey: g.scopeKey, slug: g.slug } },
      // Don't reset publishedAt, viewCount or verifiedCount on re-seed.
      update: core,
      create: { slug: g.slug, scopeKey: g.scopeKey, publishedAt: verifiedAt, ...core },
    });

    await Promise.all([
      tx.guideFee.deleteMany({ where: { guideId: guide.id } }),
      tx.guideDocument.deleteMany({ where: { guideId: guide.id } }),
      tx.guideStep.deleteMany({ where: { guideId: guide.id } }),
      tx.guideTip.deleteMany({ where: { guideId: guide.id } }),
      tx.guideFaq.deleteMany({ where: { guideId: guide.id } }),
    ]);

    await tx.guideFee.createMany({
      data: g.fees.map((f, i) => ({
        guideId: guide.id,
        kind: f.kind ?? "OFFICIAL",
        labelEn: f.label.en,
        labelUr: f.label.ur,
        amount: f.amount,
        payAtEn: f.payAt?.en ?? null,
        payAtUr: f.payAt?.ur ?? null,
        isHeadline: !!f.isHeadline,
        sortOrder: i,
      })),
    });

    await tx.guideDocument.createMany({
      data: g.documents.map((d, i) => ({
        guideId: guide.id,
        labelEn: d.label.en,
        labelUr: d.label.ur,
        noteEn: d.note?.en ?? null,
        noteUr: d.note?.ur ?? null,
        quantity: d.quantity ?? 1,
        isOriginal: !!d.isOriginal,
        isOptional: !!d.isOptional,
        sortOrder: i,
      })),
    });

    await tx.guideStep.createMany({
      data: g.steps.map((s, i) => ({
        guideId: guide.id,
        order: i + 1,
        titleEn: s.title.en,
        titleUr: s.title.ur,
        bodyEn: s.body.en,
        bodyUr: s.body.ur,
        counterEn: s.counter?.en ?? null,
        counterUr: s.counter?.ur ?? null,
        tipEn: s.tip?.en ?? null,
        tipUr: s.tip?.ur ?? null,
      })),
    });

    await tx.guideTip.createMany({
      data: g.tips.map((t, i) => ({
        guideId: guide.id,
        textEn: t.text.en,
        textUr: t.text.ur,
        isWarning: !!t.isWarning,
        sortOrder: i,
      })),
    });

    await tx.guideFaq.createMany({
      data: g.faqs.map((f, i) => ({
        guideId: guide.id,
        questionEn: f.question.en,
        questionUr: f.question.ur,
        answerEn: f.answer.en,
        answerUr: f.answer.ur,
        sortOrder: i,
      })),
    });
  });

  console.log(`✓ guide /guide/${g.scopeKey}/${g.slug}`);
}

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "";
  if (!email) {
    console.log("• SEED_ADMIN_EMAIL not set: skipping admin user");
    return;
  }

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  const reset = process.env.SEED_ADMIN_RESET_PASSWORD === "true";

  if (existing && !reset) {
    // Never overwrite a password that may have been changed since the first seed.
    await prisma.adminUser.update({ where: { email }, data: { role: "ADMIN", isActive: true } });
    console.log(`✓ admin exists: ${email} (password unchanged; set SEED_ADMIN_RESET_PASSWORD=true to reset)`);
    return;
  }

  if (password.length < 12) {
    throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters to create or reset the admin account");
  }
  const passwordHash = await bcrypt.hash(password, 12);

  if (existing) {
    await prisma.adminUser.update({
      where: { email },
      // Bumping sessionVersion signs out any existing sessions.
      data: { passwordHash, role: "ADMIN", isActive: true, sessionVersion: { increment: 1 } },
    });
    console.log(`✓ admin password reset: ${email}`);
  } else {
    await prisma.adminUser.create({ data: { email, passwordHash, role: "ADMIN" } });
    console.log(`✓ admin created: ${email}`);
  }
}

async function main() {
  console.log("Seeding NoChakkar.com …");
  await seedCities();
  await seedCategories();
  await seedOffices();
  for (const g of guides) await seedGuide(g);
  await seedAdmin();
  console.log("Done.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
