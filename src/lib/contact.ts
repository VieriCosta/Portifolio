export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export async function sendContact(
  endpoint: string,
  message: ContactMessage,
  { timeoutMs = 15000, fetchImpl = fetch } = {},
): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      signal: controller.signal,
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...message, _replyto: message.email }),
    });
    if (!response.ok) throw new Error('Failed to send message');
  } finally {
    clearTimeout(timeout);
  }
}
