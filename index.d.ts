/// <reference lib="es2018.asynciterable" />
export {};

declare global {
  /* ---------------------------
     SUMMARIZER
     https://developer.chrome.com/docs/ai/summarizer-api
  --------------------------- */

  type SummarizerType = "key-points" | "tldr" | "teaser" | "headline";
  type SummarizerFormat = "markdown" | "plain-text";
  type SummarizerLength = "short" | "medium" | "long";
  type SummarizerPreference = "auto" | "speed" | "capability";
  type SummarizerAvailability = "available" | "unavailable" | "downloadable";

  interface SummarizerDownloadProgressEvent {
    readonly loaded: number;
  }

  interface SummarizerMonitor {
    addEventListener(
      type: "downloadprogress",
      listener: (e: SummarizerDownloadProgressEvent) => void,
    ): void;
  }

  interface SummarizerOptions {
    sharedContext?: string;
    type?: SummarizerType;
    format?: SummarizerFormat;
    length?: SummarizerLength;
    preference?: SummarizerPreference;
    expectedInputLanguages?: string[];
    outputLanguage?: string;
    expectedContextLanguages?: string[];
    monitor?(m: SummarizerMonitor): void;
  }

  interface SummarizerSummarizeOptions {
    /** Optional context to improve the summary for this call. */
    context?: string;
  }

  interface Summarizer {
    /** Batch summarization: process full input and return the summary. */
    summarize(
      text: string,
      options?: SummarizerSummarizeOptions,
    ): Promise<string>;
    /** Streaming summarization: yields chunks as the summary is generated. */
    summarizeStreaming(
      text: string,
      options?: SummarizerSummarizeOptions,
    ): AsyncGenerator<string, void, undefined>;
  }

  interface SummarizerConstructor {
    create(options?: SummarizerOptions): Promise<Summarizer>;
    availability(): Promise<SummarizerAvailability>;
  }

  var Summarizer: SummarizerConstructor;

  /* ---------------------------
     WRITER
     https://developer.chrome.com/docs/ai/writer-api
  --------------------------- */

  type WriterTone = "formal" | "neutral" | "casual";
  type WriterFormat = "markdown" | "plain-text";
  type WriterLength = "short" | "medium" | "long";
  type WriterAvailability = "available" | "unavailable" | "downloadable";

  interface WriterDownloadProgressEvent {
    readonly loaded: number;
  }

  interface WriterMonitor {
    addEventListener(
      type: "downloadprogress",
      listener: (e: WriterDownloadProgressEvent) => void,
    ): void;
  }

  interface WriterOptions {
    tone?: WriterTone;
    format?: WriterFormat;
    length?: WriterLength;
    sharedContext?: string;
    expectedInputLanguages?: string[];
    expectedContextLanguages?: string[];
    outputLanguage?: string;
    monitor?(m: WriterMonitor): void;
    signal?: AbortSignal;
  }

  interface WriterWriteOptions {
    context?: string;
    signal?: AbortSignal;
  }

  interface Writer {
    write(prompt: string, options?: WriterWriteOptions): Promise<string>;
    writeStreaming(
      prompt: string,
      options?: WriterWriteOptions,
    ): AsyncGenerator<string, void, undefined>;
    destroy(): void;
  }

  interface WriterConstructor {
    create(options?: WriterOptions): Promise<Writer>;
    availability(): Promise<WriterAvailability>;
  }

  var Writer: WriterConstructor;

  /* ---------------------------
     REWRITER
     https://developer.chrome.com/docs/ai/rewriter-api
  --------------------------- */

  type RewriterTone = "more-formal" | "as-is" | "more-casual";
  type RewriterFormat = "as-is" | "markdown" | "plain-text";
  type RewriterLength = "shorter" | "as-is" | "longer";
  type RewriterAvailability = "available" | "unavailable" | "downloadable";

  interface RewriterDownloadProgressEvent {
    readonly loaded: number;
  }

  interface RewriterMonitor {
    addEventListener(
      type: "downloadprogress",
      listener: (e: RewriterDownloadProgressEvent) => void,
    ): void;
  }

  interface RewriterOptions {
    tone?: RewriterTone;
    format?: RewriterFormat;
    length?: RewriterLength;
    sharedContext?: string;
    expectedInputLanguages?: string[];
    expectedContextLanguages?: string[];
    outputLanguage?: string;
    monitor?(m: RewriterMonitor): void;
    signal?: AbortSignal;
  }

  interface RewriterRewriteOptions {
    context?: string;
    tone?: RewriterTone;
    signal?: AbortSignal;
  }

  interface Rewriter {
    rewrite(text: string, options?: RewriterRewriteOptions): Promise<string>;
    rewriteStreaming(
      text: string,
      options?: RewriterRewriteOptions,
    ): AsyncGenerator<string, void, undefined>;
    destroy(): void;
  }

  interface RewriterConstructor {
    create(options?: RewriterOptions): Promise<Rewriter>;
    availability(): Promise<RewriterAvailability>;
  }

  var Rewriter: RewriterConstructor;

  /* ---------------------------
     PROOFREADER
     https://developer.chrome.com/docs/ai/proofreader-api
  --------------------------- */

  type ProofreaderAvailability = "available" | "unavailable" | "downloadable";

  interface ProofreaderDownloadProgressEvent {
    readonly loaded: number;
  }

  interface ProofreaderMonitor {
    addEventListener(
      type: "downloadprogress",
      listener: (e: ProofreaderDownloadProgressEvent) => void,
    ): void;
  }

  interface ProofreaderOptions {
    expectedInputLanguages?: string[];
    monitor?(m: ProofreaderMonitor): void;
  }

  interface ProofreaderCorrection {
    startIndex: number;
    endIndex: number;
    replacement?: string;
  }

  interface ProofreadResult {
    correctedInput: string;
    corrections: ProofreaderCorrection[];
  }

  interface Proofreader {
    proofread(text: string): Promise<ProofreadResult>;
  }

  interface ProofreaderConstructor {
    create(options?: ProofreaderOptions): Promise<Proofreader>;
    availability(): Promise<ProofreaderAvailability>;
  }

  var Proofreader: ProofreaderConstructor;

  /* ---------------------------
     TRANSLATOR
     https://developer.chrome.com/docs/ai/translator-api
  --------------------------- */

  type TranslatorAvailability = "available" | "unavailable" | "downloadable";

  interface TranslatorDownloadProgressEvent {
    readonly loaded: number;
  }

  interface TranslatorMonitor {
    addEventListener(
      type: "downloadprogress",
      listener: (e: TranslatorDownloadProgressEvent) => void,
    ): void;
  }

  interface TranslatorOptions {
    sourceLanguage: string;
    targetLanguage: string;
    monitor?(m: TranslatorMonitor): void;
  }

  interface TranslatorAvailabilityOptions {
    sourceLanguage: string;
    targetLanguage: string;
  }

  interface Translator {
    translate(text: string): Promise<string>;
    translateStreaming(text: string): AsyncGenerator<string, void, undefined>;
  }

  interface TranslatorConstructor {
    create(options: TranslatorOptions): Promise<Translator>;
    availability(
      options?: TranslatorAvailabilityOptions,
    ): Promise<TranslatorAvailability>;
  }

  var Translator: TranslatorConstructor;

  /* ---------------------------
     LANGUAGE DETECTOR
     https://developer.chrome.com/docs/ai/language-detection
  --------------------------- */

  type LanguageDetectorAvailability =
    | "available"
    | "unavailable"
    | "downloadable";

  interface LanguageDetectorDownloadProgressEvent {
    readonly loaded: number;
  }

  interface LanguageDetectorMonitor {
    addEventListener(
      type: "downloadprogress",
      listener: (e: LanguageDetectorDownloadProgressEvent) => void,
    ): void;
  }

  interface LanguageDetectionResult {
    detectedLanguage: string;
    confidence: number;
  }

  interface LanguageDetectorOptions {
    monitor?(m: LanguageDetectorMonitor): void;
  }

  interface LanguageDetector {
    detect(text: string): Promise<LanguageDetectionResult[]>;
  }

  interface LanguageDetectorConstructor {
    create(options?: LanguageDetectorOptions): Promise<LanguageDetector>;
    availability(): Promise<LanguageDetectorAvailability>;
  }

  var LanguageDetector: LanguageDetectorConstructor;

  /* ---------------------------
     PROMPT API (Language Model)
     https://developer.chrome.com/docs/ai/prompt-api
  --------------------------- */

  type LanguageModelAvailability = "available" | "unavailable" | "downloading";

  interface LanguageModelDownloadProgressEvent {
    readonly loaded: number;
  }

  interface LanguageModelMonitor {
    addEventListener(
      type: "downloadprogress",
      listener: (e: LanguageModelDownloadProgressEvent) => void,
    ): void;
  }

  interface LanguageModelExpectedInput {
    type: "text" | "image" | "audio";
    languages?: string[];
  }

  /** Expected output: text only, with optional languages. */
  interface LanguageModelExpectedOutput {
    type: "text";
    languages?: string[];
  }

  interface TextContentPart {
    type: "text";
    value: string;
  }

  interface ImageContentPart {
    type: "image";
    value:
      | HTMLImageElement
      | SVGImageElement
      | HTMLVideoElement
      | HTMLCanvasElement
      | ImageBitmap
      | OffscreenCanvas
      | VideoFrame
      | Blob
      | ImageData;
  }

  interface AudioContentPart {
    type: "audio";
    value: AudioBuffer | ArrayBufferView | ArrayBuffer | Blob;
  }

  type LanguageModelContentPart =
    | TextContentPart
    | ImageContentPart
    | AudioContentPart;

  interface LanguageModelPromptMessage {
    role: "system" | "user" | "assistant";
    content: string | LanguageModelContentPart[];
    prefix?: boolean;
  }

  interface LanguageModelParams {
    defaultTopK: number;
    maxTopK: number;
    defaultTemperature: number;
    maxTemperature: number;
  }

  interface LanguageModelCreateOptions {
    monitor?(m: LanguageModelMonitor): void;
    signal?: AbortSignal;
    initialPrompts?: LanguageModelPromptMessage[];
    expectedInputs?: LanguageModelExpectedInput[];
    expectedOutputs?: LanguageModelExpectedOutput[];
    temperature?: number;
    topK?: number;
  }

  interface LanguageModelAvailabilityOptions {
    expectedInputs?: LanguageModelExpectedInput[];
    expectedOutputs?: LanguageModelExpectedOutput[];
  }

  interface LanguageModelPromptOptions {
    responseConstraint?: object;
    omitResponseConstraintInput?: boolean;
    signal?: AbortSignal;
  }

  interface LanguageModelSession {
    prompt(
      prompt: string | LanguageModelPromptMessage[],
      options?: LanguageModelPromptOptions,
    ): Promise<string>;
    promptStreaming(
      prompt: string | LanguageModelPromptMessage[],
      options?: LanguageModelPromptOptions,
    ): AsyncGenerator<string, void, undefined>;
    append(messages: LanguageModelPromptMessage[]): Promise<void>;
    clone(options?: { signal?: AbortSignal }): Promise<LanguageModelSession>;
    destroy(): void;
    readonly contextUsage: number;
    readonly contextWindow: number;
    measureContextUsage?(
      prompt?: string | LanguageModelPromptMessage[],
      options?: Pick<LanguageModelPromptOptions, "responseConstraint">,
    ): Promise<{ used: number; total: number }>;
  }

  interface LanguageModelConstructor {
    availability(
      options?: LanguageModelAvailabilityOptions,
    ): Promise<LanguageModelAvailability>;
    create(options?: LanguageModelCreateOptions): Promise<LanguageModelSession>;
    params?(): Promise<LanguageModelParams>;
  }

  var LanguageModel: LanguageModelConstructor;

  /** @deprecated Prefer global LanguageModel. createLanguageModel() may be removed in the future. */
  interface AI {
    createLanguageModel(): Promise<LanguageModelSession>;
  }

  interface Window {
    ai: AI;
  }
}
