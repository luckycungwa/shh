import appeals from "../../public/data/appeals.json";
import bankingMethods from "../../public/data/banking-methods.json";
import declineReasons from "../../public/data/decline-reasons.json";
import faqs from "../../public/data/faqs.json";
import guides from "../../public/data/guides.json";
import newScams from "../../public/data/newScams.json";
import officeCities from "../../public/data/officeCities.json";
import paymentScheduleForecast from "../../public/data/payment-schedule-forecast.json";
import provinces from "../../public/data/provinces.json";
import resources from "../../public/data/resources.json";
import scamPrevention from "../../public/data/scamPrevention.json";
import scams from "../../public/data/scams.json";
import statusMeanings from "../../public/data/status-meanings.json";
import updates from "../../public/data/updates.json";
import careDependencyGrant from "../../public/data/grants/care-dependency-grant.json";
import childSupportGrant from "../../public/data/grants/child-support-grant.json";
import disabilityGrant from "../../public/data/grants/disability-grant.json";
import fosterChildGrant from "../../public/data/grants/foster-child-grant.json";
import grantInAid from "../../public/data/grants/grant-in-aid.json";
import oldAgePension from "../../public/data/grants/old-age-pension.json";
import srdR370Grant from "../../public/data/grants/srd-r370-grant.json";
import warVeteransGrant from "../../public/data/grants/war-veterans-grant.json";

const grantData = {
  "care-dependency-grant.json": careDependencyGrant,
  "child-support-grant.json": childSupportGrant,
  "disability-grant.json": disabilityGrant,
  "foster-child-grant.json": fosterChildGrant,
  "grant-in-aid.json": grantInAid,
  "old-age-pension.json": oldAgePension,
  "srd-r370-grant.json": srdR370Grant,
  "war-veterans-grant.json": warVeteransGrant,
};

const publicData = {
  "appeals.json": appeals,
  "banking-methods.json": bankingMethods,
  "decline-reasons.json": declineReasons,
  "faqs.json": faqs,
  "guides.json": guides,
  "newScams.json": newScams,
  "officeCities.json": officeCities,
  "payment-schedule-forecast.json": paymentScheduleForecast,
  "provinces.json": provinces,
  "resources.json": resources,
  "scamPrevention.json": scamPrevention,
  "scams.json": scams,
  "status-meanings.json": statusMeanings,
  "updates.json": updates,
};

export type PublicDataFile = keyof typeof publicData;

export function getPublicData<File extends PublicDataFile>(file: File): (typeof publicData)[File] {
  return publicData[file];
}

export const grantDataFiles = Object.keys(grantData);

export function getGrantData(file: string) {
  if (!(file in grantData)) {
    throw new Error(`Unknown grant data file: ${file}`);
  }
  return grantData[file as keyof typeof grantData];
}
