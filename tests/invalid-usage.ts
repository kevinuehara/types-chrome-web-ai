/// <reference path="../index.d.ts" />
/**
 * Type tests: these lines must FAIL type-checking.
 * Each block uses @ts-expect-error to assert that the wrong usage is rejected.
 * Run: npm run typecheck — this file should still compile because errors are expected.
 */

async function invalidSummarizer() {
  if (typeof Summarizer === "undefined") return;
  // @ts-expect-error - create() expects options object or undefined, not string
  await Summarizer.create("invalid");
  const s = await Summarizer.create();
  // @ts-expect-error - summarize() first arg must be string
  await s.summarize(123);
}

async function invalidTranslator() {
  if (typeof Translator === "undefined") return;
  // @ts-expect-error - create() requires sourceLanguage and targetLanguage
  await Translator.create({});
  // @ts-expect-error - sourceLanguage is required
  await Translator.create({ targetLanguage: "en" });
}

async function invalidProofreader() {
  if (typeof Proofreader === "undefined") return;
  const p = await Proofreader.create();
  // @ts-expect-error - proofread() returns Promise<ProofreadResult>, not string
  const x: string = await p.proofread("text");
}

async function invalidLanguageDetector() {
  if (typeof LanguageDetector === "undefined") return;
  const d = await LanguageDetector.create();
  // @ts-expect-error - detect() returns Promise<LanguageDetectionResult[]>, not string
  const r: string = await d.detect("hi");
}
