import { LlmProvider, SpeechToTextProvider, TextToSpeechProvider } from "./providers.js";
import { resolveSystemPrompt, SupportedLanguage } from "./prompts.js";
import { AudioChunk, ChatTurn, Metrics } from "./types.js";

export type VoiceAgentOptions = {
  language?: SupportedLanguage;
  systemPrompt?: string;
};

export class VoiceAgent {
  private readonly history: ChatTurn[];

  constructor(
    private readonly stt: SpeechToTextProvider,
    private readonly llm: LlmProvider,
    private readonly tts: TextToSpeechProvider,
    options: VoiceAgentOptions = {}
  ) {
    const language = options.language ?? "fr";
    const systemPrompt = options.systemPrompt ?? resolveSystemPrompt(language);
    this.history = [{ role: "system", content: systemPrompt }];
  }

  async runTurn(audioStream: AsyncIterable<AudioChunk>): Promise<{
    textResponse: string;
    audioResponse: AudioChunk[];
    metrics: Metrics;
  }> {
    const started = performance.now();
    let sttDoneAt = started;
    const transcriptParts: string[] = [];

    for await (const part of this.stt.transcribe(audioStream)) {
      if (part.isFinal) {
        transcriptParts.push(part.text);
        sttDoneAt = performance.now();
      }
    }

    const userText = transcriptParts.join(" ").trim() || "(audio incompris)";
    this.history.push({ role: "user", content: userText });

    let llmStartedStreamingAt = 0;
    let llmDoneAt = 0;
    let response = "";

    for await (const chunk of this.llm.generate(this.history)) {
      if (llmStartedStreamingAt === 0) {
        llmStartedStreamingAt = performance.now();
      }
      response += chunk.token;
      if (chunk.done) {
        llmDoneAt = performance.now();
      }
    }

    const ttsStart = performance.now();
    const audioResponse = await this.tts.synthesize(response.trim());
    const ttsDone = performance.now();

    this.history.push({ role: "assistant", content: response.trim() });

    return {
      textResponse: response.trim(),
      audioResponse,
      metrics: {
        sttLatencyMs: Math.max(0, sttDoneAt - started),
        llmFirstTokenMs: Math.max(0, llmStartedStreamingAt - sttDoneAt),
        llmFullResponseMs: Math.max(0, llmDoneAt - sttDoneAt),
        ttsLatencyMs: Math.max(0, ttsDone - ttsStart),
        endToEndLatencyMs: Math.max(0, ttsDone - started)
      }
    };
  }
}
