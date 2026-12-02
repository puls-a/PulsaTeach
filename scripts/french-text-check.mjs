const missingAccentPattern = /\b(?:Ecrire|Verifier|Piege|declaration|Mecanisme|decide)\b/gi;

export function findMissingFrenchAccents(text) {
  return [...new Set(String(text || "").match(missingAccentPattern) || [])];
}
