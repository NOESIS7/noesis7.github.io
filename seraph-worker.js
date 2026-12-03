import { WebWorkerMLCEngineHandler } from "https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.84/lib/index.js";
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = event => handler.onmessage(event);
