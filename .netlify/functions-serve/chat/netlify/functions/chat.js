var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// netlify/functions/chat.js
var chat_exports = {};
__export(chat_exports, {
  handler: () => handler
});
module.exports = __toCommonJS(chat_exports);
async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type" } };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method Not Allowed" }) };
  }
  try {
    console.groupCollapsed("Function invoked");
    console.log("event.path:", event.path);
    console.log("event.headers:", event.headers);
    console.log("event.httpMethod:", event.httpMethod);
    console.log("event.rawBody:", event.body?.slice?.(0, 1e3));
    console.groupEnd();
    const { message } = JSON.parse(event.body || "{}");
    if (!message || !String(message).trim()) {
      console.error("Bad request: empty message");
      return { statusCode: 400, body: JSON.stringify({ error: "\uBA54\uC2DC\uC9C0\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4." }) };
    }
    const OPENAI_KEY = process.env.OPENAI_API_KEY || process.env.OPENAI_KEY;
    const MODEL = process.env.OPENAI_MODEL || "gpt-5-mini";
    const TEMP = Number(process.env.OPENAI_TEMPERATURE ?? 1);
    const MAX_COMP = Number(process.env.OPENAI_MAX_COMPLETION_TOKENS ?? 800);
    const MAX_TOK = Number(process.env.OPENAI_MAX_TOKENS ?? 500);
    console.log("env check", { model: MODEL, hasKey: !!OPENAI_KEY, TEMP, MAX_COMP, MAX_TOK });
    if (!OPENAI_KEY) {
      console.error("OPENAI API key missing in env");
      return { statusCode: 500, body: JSON.stringify({ error: "OpenAI API key not configured" }) };
    }
    const fetchFn = globalThis.fetch || (await import("node-fetch")).default;
    const body = {
      model: MODEL,
      messages: [
        { role: "system", content: "\uB2F9\uC2E0\uC740 \uBD80\uC0B0 \uC5EC\uD589 \uC804\uBB38 AI\uC785\uB2C8\uB2E4. \uCE5C\uC808\uD558\uACE0 \uAC04\uACB0\uD558\uAC8C \uB2F5\uBCC0\uD558\uC138\uC694." },
        { role: "user", content: String(message) }
      ],
      temperature: TEMP
    };
    if (/^gpt-5|^gpt-4o/i.test(MODEL)) body.max_completion_tokens = MAX_COMP;
    else body.max_tokens = MAX_TOK;
    console.log("Upstream request body (trim):", JSON.stringify(body).slice(0, 2e3));
    const resp = await fetchFn("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${OPENAI_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const text = await resp.text().catch(() => "");
    console.log("Upstream raw response (trim):", text?.slice?.(0, 4e3));
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch (e) {
      data = null;
      console.warn("Upstream response not JSON");
    }
    console.log("OpenAI upstream status", resp.status, data ? data.choices?.length ? "choices" : Object.keys(data).slice(0, 3) : "no-json");
    if (!resp.ok) {
      console.error("Upstream error body:", data || text);
      return { statusCode: resp.status, body: JSON.stringify(data || { error: text }) };
    }
    let assistantMessage = (data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text || "").trim();
    if (!assistantMessage) {
      const dataContext = data?.context || "";
      const relatedData = data?.related || [];
      if (dataContext && String(dataContext).trim()) assistantMessage = `\uB2E4\uC74C \uAD00\uB828 \uC815\uBCF4\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4:

${dataContext}`;
      else if (Array.isArray(relatedData) && relatedData.length) assistantMessage = `\uB2E4\uC74C \uC7A5\uC18C\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4:
${relatedData.map((d) => `- ${d.title || d.name} (${d.addr1 || d.address || "\uC8FC\uC18C \uC5C6\uC74C"})`).join("\n")}`;
      else assistantMessage = "\uC8C4\uC1A1\uD569\uB2C8\uB2E4. \uC751\uB2F5\uC744 \uC0DD\uC131\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.";
      console.log("Fallback assistantMessage used");
    }
    console.log("Returning assistantMessage (trim):", assistantMessage.slice(0, 1e3));
    return { statusCode: 200, headers: { "Access-Control-Allow-Origin": "*" }, body: JSON.stringify({ reply: assistantMessage }) };
  } catch (err) {
    console.error("handler error", err && (err.stack || err));
    return { statusCode: 500, body: JSON.stringify({ error: "\uC11C\uBC84 \uC624\uB958" }) };
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  handler
});
//# sourceMappingURL=chat.js.map
