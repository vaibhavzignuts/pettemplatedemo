// ─── Companion Types ──────────────────────────────────────────────────────────

export interface CompanionPhoto {
  url: string;
}

export interface CompanionName {
  text: string;
}

export interface CompanionExtension {
  url: string;
  valueString?: string;
  valueDecimal?: number;
  valueBoolean?: boolean;
  extension?: Array<{
    url: string;
    valueBoolean?: boolean;
    valueString?: string;
  }>;
}

export interface AnimalSpeciesCoding {
  system: string;
  code: string;
  display: string;
}

export interface AnimalSpecies {
  coding: AnimalSpeciesCoding[];
  text: string;
}

export interface AnimalBreed {
  text: string;
}

export interface AnimalGenderStatus {
  coding: Array<{ system: string; code: string; display: string }>;
  text: string;
}

export interface Animal {
  species: AnimalSpecies;
  breed: AnimalBreed;
  genderStatus: AnimalGenderStatus;
}

export interface CompanionResource {
  resourceType: 'Patient';
  id: string;
  active: boolean;
  name: CompanionName[];
  gender: string;
  birthDate: string;
  photo?: CompanionPhoto[];
  identifier?: Array<{ system: string; value: string }>;
  extension: CompanionExtension[];
  animal: Animal;
  meta: { lastUpdated: string };
}

export interface ParentTelecom {
  system: 'phone' | 'email';
  value: string;
}

export interface ParentResource {
  resourceType: 'RelatedPerson';
  id: string;
  name: Array<{ use: string; text: string; given: string[]; family: string }>;
  telecom: ParentTelecom[];
  photo?: CompanionPhoto[];
  birthDate: string;
  extension?: Array<{
    url: string;
    valueString?: string;
    valueBoolean?: boolean;
  }>;
}

export interface CompanionLink {
  linkId: string;
  organisationId: string;
  organisationType: string;
  status: string;
  companion: CompanionResource;
  parent: ParentResource;
}

// ─── Normalised Companion (used in UI) ───────────────────────────────────────

export interface Companion {
  id: string;
  name: string;
  species: string;
  breed: string;
  gender: string;
  birthDate: string;
  photoUrl?: string;
  weight?: number;
  colour?: string;
  bloodGroup?: string;
  isNeutered: boolean;
  countryOfOrigin?: string;
  ownerName: string;
  ownerEmail?: string;
  ownerPhone?: string;
}
