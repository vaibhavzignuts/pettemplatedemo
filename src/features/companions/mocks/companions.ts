import type { CompanionLink } from '../types/companion';

// ─── Raw Mock Data (mirrors backend API response) ─────────────────────────────

export const MOCK_COMPANION_LINKS: CompanionLink[] = [
  // ── Doggy (Akita, Dog) ────────────────────────────────────────────────────
  {
    linkId: '6971e6785934bff94ee07b16',
    organisationId: '6970ca8262012cc3e1c93099',
    organisationType: 'HOSPITAL',
    status: 'ACTIVE',
    companion: {
      resourceType: 'Patient',
      id: '6971e5d25934bff94ee07942',
      active: true,
      name: [{ text: 'Doggy' }],
      gender: 'male',
      birthDate: '1996-01-02',
      photo: [
        {
          url: 'https://d2kyjiikho62xx.cloudfront.net/companion/6971e5d25934bff94ee07942/d2a16e71-7c3b-454c-8d09-f9eb6cfc0a3c.jpg',
        },
      ],
      identifier: [
        { system: 'http://example.org/fhir/Identifier/microchip', value: '1234' },
        { system: 'http://example.org/fhir/Identifier/passport', value: '5678' },
      ],
      extension: [
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-species-code',
          valueString: 'YSPEC:CANINE',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-breed-code',
          valueString: 'YBREED:CANINE:AKITA',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-weight',
          valueDecimal: 123,
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-colour',
          valueString: 'White',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-blood-group',
          valueString: 'DEA 1.1 Positive',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-age-when-neutered',
          valueString: '6',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-country-of-origin',
          valueString: 'Albania',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-source',
          valueString: 'shop',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-profile-complete',
          valueBoolean: true,
        },
      ],
      animal: {
        species: {
          coding: [{ system: 'http://hl7.org/fhir/animal-species', code: 'canislf', display: 'Dog' }],
          text: 'Dog',
        },
        breed: { text: 'Akita' },
        genderStatus: {
          coding: [{ system: 'http://hl7.org/fhir/animal-genderstatus', code: 'neutered', display: 'Neutered' }],
          text: 'Neutered',
        },
      },
      meta: { lastUpdated: '2026-03-24T06:15:02.050Z' },
    },
    parent: {
      resourceType: 'RelatedPerson',
      id: '6971e5995934bff94ee0792e',
      name: [{ use: 'official', text: 'Harshit Wandhare', given: ['Harshit'], family: 'Wandhare' }],
      telecom: [
        { system: 'phone', value: '+919307633967' },
        { system: 'email', value: 'harshit@yosemitecrew.com' },
      ],
      photo: [
        {
          url: 'https://d2kyjiikho62xx.cloudfront.net/parent/6971e5995934bff94ee0792e/2c7a2e66-44a1-4f7b-aefa-fd77952fecd8.jpg',
        },
      ],
      birthDate: '1999-02-01',
      extension: [
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/parent-profile-completed',
          valueBoolean: true,
        },
      ],
    },
  },

  // ── Horsee (Equine) ───────────────────────────────────────────────────────
  {
    linkId: '698305db1fe6c1d61523152a',
    organisationId: '6970ca8262012cc3e1c93099',
    organisationType: 'HOSPITAL',
    status: 'PENDING',
    companion: {
      resourceType: 'Patient',
      id: '698300b41fe6c1d615230e92',
      active: true,
      name: [{ text: 'Horsee' }],
      gender: 'male',
      birthDate: '2024-02-06',
      photo: [
        {
          url: 'https://d2kyjiikho62xx.cloudfront.net/companion/698300b41fe6c1d615230e92/89a5c665-44d1-4307-9ef1-fefcc1cb0578.jpg',
        },
      ],
      identifier: [
        { system: 'http://example.org/fhir/Identifier/microchip', value: 'micro' },
        { system: 'http://example.org/fhir/Identifier/passport', value: 'pass' },
      ],
      extension: [
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-species-code',
          valueString: 'YSPEC:EQUINE',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-breed-code',
          valueString: 'YBREED:EQUINE:ABYSSINIAN-X',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-weight',
          valueDecimal: 80,
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-colour',
          valueString: 'red',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-blood-group',
          valueString: 'Da',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-age-when-neutered',
          valueString: '0',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-country-of-origin',
          valueString: 'Angola',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-source',
          valueString: 'breeder',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-profile-complete',
          valueBoolean: true,
        },
      ],
      animal: {
        species: {
          coding: [{ system: 'http://hl7.org/fhir/animal-species', code: 'equuscab', display: 'Horse' }],
          text: 'Horse',
        },
        breed: { text: 'Abyssinian X' },
        genderStatus: {
          coding: [{ system: 'http://hl7.org/fhir/animal-genderstatus', code: 'neutered', display: 'Neutered' }],
          text: 'Neutered',
        },
      },
      meta: { lastUpdated: '2026-03-02T06:39:54.069Z' },
    },
    parent: {
      resourceType: 'RelatedPerson',
      id: '698300641fe6c1d615230e75',
      name: [{ use: 'official', text: 'Harshvardhan Parmar', given: ['Harshvardhan'], family: 'Parmar' }],
      telecom: [
        { system: 'phone', value: '+919292929292' },
        { system: 'email', value: 'harshvardhan@yosemitecrew.com' },
      ],
      photo: [
        {
          url: 'https://d2kyjiikho62xx.cloudfront.net/parent/698300641fe6c1d615230e75/a4b87bfb-b5d5-442a-8018-37706019f330.jpg',
        },
      ],
      birthDate: '1995-02-04',
      extension: [
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/parent-profile-completed',
          valueBoolean: true,
        },
      ],
    },
  },

  // ── Ralph (Belgian Street Dog) ────────────────────────────────────────────
  {
    linkId: '6984d1261fe6c1d615235adc',
    organisationId: '6970ca8262012cc3e1c93099',
    organisationType: 'HOSPITAL',
    status: 'PENDING',
    companion: {
      resourceType: 'Patient',
      id: '6984d1261fe6c1d615235ad5',
      active: true,
      name: [{ text: 'Ralph' }],
      gender: 'male',
      birthDate: '2026-02-05',
      photo: undefined,
      identifier: [
        { system: 'http://example.org/fhir/Identifier/microchip', value: 'micro sample' },
        { system: 'http://example.org/fhir/Identifier/passport', value: 'passsample' },
      ],
      extension: [
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-species-code',
          valueString: 'YSPEC:CANINE',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-breed-code',
          valueString: 'YBREED:CANINE:BELGIAN-STREET-DOG',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-weight',
          valueDecimal: 2,
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-colour',
          valueString: 'Brown',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-blood-group',
          valueString: 'DEA 1.1 Negative',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-age-when-neutered',
          valueString: '1',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-country-of-origin',
          valueString: 'United Kingdom',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-source',
          valueString: 'shop',
        },
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/companion-profile-complete',
          valueBoolean: true,
        },
      ],
      animal: {
        species: {
          coding: [{ system: 'http://hl7.org/fhir/animal-species', code: 'canislf', display: 'Dog' }],
          text: 'Dog',
        },
        breed: { text: 'Belgian Street Dog' },
        genderStatus: {
          coding: [{ system: 'http://hl7.org/fhir/animal-genderstatus', code: 'neutered', display: 'Neutered' }],
          text: 'Neutered',
        },
      },
      meta: { lastUpdated: '2026-03-18T05:40:22.602Z' },
    },
    parent: {
      resourceType: 'RelatedPerson',
      id: '6984d1251fe6c1d615235ad1',
      name: [{ use: 'official', text: 'Tomas Reyes', given: ['Tomas'], family: 'Reyes' }],
      telecom: [
        { system: 'phone', value: '214-300-9032' },
        { system: 'email', value: 'tomas@tomas.tomas' },
      ],
      birthDate: '2026-02-02',
      extension: [
        {
          url: 'https://yosemitecrew.com/fhir/StructureDefinition/parent-profile-completed',
          valueBoolean: true,
        },
      ],
    },
  },
];
