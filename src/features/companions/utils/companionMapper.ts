import type { CompanionLink, CompanionExtension } from '../types/companion';
import type { Companion } from '../types/companion';

// ─── Extension Helpers ────────────────────────────────────────────────────────

function getExtensionString(
  extensions: CompanionExtension[],
  urlSuffix: string,
): string | undefined {
  return extensions.find(e => e.url.endsWith(urlSuffix))?.valueString;
}

function getExtensionDecimal(
  extensions: CompanionExtension[],
  urlSuffix: string,
): number | undefined {
  return extensions.find(e => e.url.endsWith(urlSuffix))?.valueDecimal;
}

// ─── Mapper ───────────────────────────────────────────────────────────────────

export function mapCompanionLinkToCompanion(link: CompanionLink): Companion {
  const { companion, parent } = link;
  const ext = companion.extension;

  const isNeutered =
    companion.animal.genderStatus.coding[0]?.code === 'neutered';

  const ownerEmail = parent.telecom.find(t => t.system === 'email')?.value;
  const ownerPhone = parent.telecom.find(t => t.system === 'phone')?.value;

  return {
    id: companion.id,
    name: companion.name[0]?.text ?? 'Unknown',
    species: companion.animal.species.text,
    breed: companion.animal.breed.text,
    gender: companion.gender,
    birthDate: companion.birthDate,
    photoUrl: companion.photo?.[0]?.url,
    weight: getExtensionDecimal(ext, 'companion-weight'),
    colour: getExtensionString(ext, 'companion-colour'),
    bloodGroup: getExtensionString(ext, 'companion-blood-group'),
    isNeutered,
    countryOfOrigin: getExtensionString(ext, 'companion-country-of-origin'),
    ownerName: parent.name[0]?.text ?? 'Unknown Owner',
    ownerEmail,
    ownerPhone,
  };
}

export function mapCompanionLinks(links: CompanionLink[]): Companion[] {
  return links.map(mapCompanionLinkToCompanion);
}
