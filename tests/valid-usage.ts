/// <reference path="../index.d.ts" />
/**
 * Type tests: valid usage of Chrome Web AI APIs.
 * Run: npm run typecheck
 * If this file compiles, the type definitions are working.
 */

async function testSummarizer() {
  if (typeof Summarizer === "undefined") return;
  const availability: SummarizerAvailability = await Summarizer.availability();
  if (availability === "unavailable") return;
  const summarizer = await Summarizer.create({
    type: "key-points",
    format: "markdown",
    length: "short",
  });
  const summary: string = await summarizer.summarize("Some long text.");
  const stream = summarizer.summarizeStreaming("More text.", { context: "Article" });
  for await (const chunk of stream) {
    const _: string = chunk;
  }
}

async function testWriter() {
  if (typeof Writer === "undefined") return;
  const writer = await Writer.create({ tone: "formal", format: "plain-text" });
  const result: string = await writer.write("Write an email.", { context: "Work" });
  const stream = writer.writeStreaming("Another prompt.");
  for await (const chunk of stream) {
    const _: string = chunk;
  }
  writer.destroy();
}

async function testRewriter() {
  if (typeof Rewriter === "undefined") return;
  const rewriter = await Rewriter.create({
    tone: "more-formal",
    length: "as-is",
  });
  const result: string = await rewriter.rewrite("fix this text", {
    context: "Email",
    tone: "more-casual",
  });
  const stream = rewriter.rewriteStreaming("text", { context: "Review" });
  for await (const chunk of stream) {
    const _: string = chunk;
  }
  rewriter.destroy();
}

async function testProofreader() {
  if (typeof Proofreader === "undefined") return;
  const proofreader = await Proofreader.create({
    expectedInputLanguages: ["en"],
  });
  const result: ProofreadResult = await proofreader.proofread(
    "I seen him yesterday."
  );
  const _corrected: string = result.correctedInput;
  const _corrections: ProofreaderCorrection[] = result.corrections;
  result.corrections.forEach((c) => {
    const _s: number = c.startIndex;
    const _e: number = c.endIndex;
  });
}

async function testTranslator() {
  if (typeof Translator === "undefined") return;
  const availability = await Translator.availability({
    sourceLanguage: "en",
    targetLanguage: "es",
  });
  const translator = await Translator.create({
    sourceLanguage: "en",
    targetLanguage: "es",
  });
  const translated: string = await translator.translate("Hello world");
  const stream = translator.translateStreaming("Long text...");
  for await (const chunk of stream) {
    const _: string = chunk;
  }
}

async function testLanguageDetector() {
  if (typeof LanguageDetector === "undefined") return;
  const detector = await LanguageDetector.create();
  const results: LanguageDetectionResult[] = await detector.detect("Hallo Welt");
  results.forEach((r) => {
    const _lang: string = r.detectedLanguage;
    const _conf: number = r.confidence;
  });
}

async function testLanguageModel() {
  if (typeof LanguageModel === "undefined") return;
  const availability = await LanguageModel.availability({
    expectedInputs: [{ type: "text", languages: ["en"] }],
    expectedOutputs: [{ type: "text", languages: ["en"] }],
  });
  if (availability === "unavailable") return;
  const session = await LanguageModel.create({
    expectedInputs: [{ type: "text", languages: ["en"] }],
    expectedOutputs: [{ type: "text", languages: ["en"] }],
  });
  const response: string = await session.prompt("Say hello");
  const stream = session.promptStreaming("Write a poem");
  for await (const chunk of stream) {
    const _: string = chunk;
  }
  await session.append([
    { role: "user", content: "Follow-up" },
  ]);
  const cloned = await session.clone();
  const _usage: number = session.contextUsage;
  const _window: number = session.contextWindow;
  session.destroy();
}

async function testWindowAi() {
  if (typeof window === "undefined" || !window.ai) return;
  const session = await window.ai.createLanguageModel();
  const _: string = await session.prompt("Hi");
  session.destroy();
}
