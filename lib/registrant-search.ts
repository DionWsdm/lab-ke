type SearchableRegistrant = { fullName: string; email: string; phoneNumber: string };

export function matchesRegistrant(registrant: SearchableRegistrant, search: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) return true;
  if ([registrant.fullName, registrant.email, registrant.phoneNumber].some((value) => value.toLowerCase().includes(query))) return true;
  // Allow phone searches with spaces, hyphens, parentheses, or a country-code +.
  const digits = query.replace(/\D/g, "");
  return !!digits && /^[+\d\s().-]+$/.test(query) && registrant.phoneNumber.replace(/\D/g, "").includes(digits);
}
