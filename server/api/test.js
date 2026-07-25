const API_KEY = process.env.GEMINI_API_KEY;

export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.json({
    ok: true,
    hasKey: !!API_KEY,
    keyPrefix: API_KEY ? API_KEY.slice(0, 6) : null,
  });
}
