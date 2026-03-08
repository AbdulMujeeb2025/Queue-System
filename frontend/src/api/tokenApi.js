export async function generateTokenRequest(basicInfo) {
  const response = await fetch('http://localhost:5000/api/generate-token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(basicInfo),
  });

  const data = await response.json();
  // Return ok and token object (so frontend can read isUrgent and tokenNumber)
  return { ok: response.ok, token: data.token };
}
