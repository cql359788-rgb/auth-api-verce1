const KEYS = new Set([
  "QW2505-7A2F9C|2025-06-23",
  "QW2505-8B3D0E|2025-06-23"
]);
const SECRET_TOKEN = "MY_SECRET_123456";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(403).send("Forbidden");
  }

  const authHeader = req.headers["auth-token"];
  if (authHeader !== SECRET_TOKEN) {
    return res.status(401).send("Unauthorized");
  }

  const { key } = req.body;
  if (!key) {
    return res.json({ valid: false, msg: "请输入授权码" });
  }

  for (const item of KEYS) {
    const [k, expireDate] = item.split("|");
    if (k === key.trim()) {
      const valid = new Date() <= new Date(expireDate);
      return res.json({ valid, msg: valid ? "授权有效" : "已过期" });
    }
  }

  return res.json({ valid: false, msg: "无效授权码" });
}
