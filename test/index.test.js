const { detectAIReferral } = require("../index");

const urls = [
  "https://ejemplo.com?utm_source=copilot.com",
  "https://ejemplo.com?utm_source=google",
  "https://ejemplo.com?utm_source=chat.openai.com"
];

urls.forEach(url => {
  console.log(url, detectAIReferral(url));
});
