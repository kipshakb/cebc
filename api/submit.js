import { handleSubmission } from './_lib/submission.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let input;
  try {
    input = req.body; // при некорректном JSON обращение к body бросает исключение
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  const { status, body } = await handleSubmission(input, process.env);
  return res.status(status).json(body);
}
