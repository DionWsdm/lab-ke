export const DEFAULT_TRAINING_CONTACT = "Kristin: +62 877-8667-0778\nOji: +62 851-7333-0913";

export function trainingContact(contact?: string | null) {
  return contact ?? DEFAULT_TRAINING_CONTACT;
}
