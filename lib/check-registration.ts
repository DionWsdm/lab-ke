export async function checkRegistrationEmail(trainingId: string, email: string) {
  const response = await fetch(`/api/registration/${trainingId}/check`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Email belum dapat diperiksa.");
}
