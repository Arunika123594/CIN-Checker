const { parseIdentifier } = require("../frontend/parser.js");

module.exports = (request, response) => {
  response.setHeader("Cache-Control", "no-store");

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  if (!Array.isArray(request.body?.identifiers)) {
    return response.status(400).json({ error: "identifiers must be an array" });
  }

  if (request.body.identifiers.length > 1000) {
    return response.status(413).json({ error: "Maximum 1000 identifiers per request" });
  }

  const results = request.body.identifiers
    .slice(0, 1000)
    .map((identifier) => parseIdentifier(String(identifier)));

  return response.status(200).json({ results });
};
