import fetch from "node-fetch";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ reply: 'Method Not Allowed' });
    return;
  }

  const { message } = req.body;

  function isQuestion(text) {
    return text.includes('مين') || text.includes('ايه') || text.includes('ما هو') || text.includes('؟');
  }

  async function searchWiki(query) {
    try {
      const url = `https://ar.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`;
      const response = await fetch(url);
      const data = await response.json();
      return data.extract || 'ملقتش نتيجة واضحة، حاول تصيغ السؤال بطريقة تانية.';
    } catch {
      return 'حصل خطأ أثناء البحث.';
    }
  }

  let reply = '';
  if (isQuestion(message)) reply = await searchWiki(message);
  else reply = `تمام فهمتك 👌: ${message}`;

  res.status(200).json({ reply });
}
