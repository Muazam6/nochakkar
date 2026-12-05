import type { GuideSeed } from "../types";
import { passportRenewal } from "./passport-renewal";
import { islamabadVehicleTransfer } from "./islamabad-vehicle-transfer";
import { lahorePoliceCharacterCertificate } from "./lahore-police-character-certificate";
import { karachiDomicilePrc } from "./karachi-domicile-prc";
import { nadraGuides } from "./nadra";
import { passportOverseasGuides } from "./passport-overseas";
import { educationDrivingGuides } from "./education-driving";
import { punjabCivicGuides } from "./punjab-civic";
import { citizenFreeGuides } from "./citizen-free";
import { batch2Guides } from "./batch2";
import { batch3Guides } from "./batch3";
import { batch4Guides } from "./batch4";
import { batch5Guides } from "./batch5";

export const guides: GuideSeed[] = [
  passportRenewal,
  islamabadVehicleTransfer,
  lahorePoliceCharacterCertificate,
  karachiDomicilePrc,
  ...nadraGuides,
  ...passportOverseasGuides,
  ...educationDrivingGuides,
  ...punjabCivicGuides,
  ...citizenFreeGuides,
  ...batch2Guides,
  ...batch3Guides,
  ...batch4Guides,
  ...batch5Guides,
];
