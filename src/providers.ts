import { AudioChunk, ChatTurn, LlmChunk, TranscriptChunk } from "./types.js";

export interface SpeechToTextProvider {
  transcribe(chunks: AsyncIterable<AudioChunk>): AsyncIterable<TranscriptChunk>;
}

export interface LlmProvider {
  generate(history: ChatTurn[]): AsyncIterable<LlmChunk>;
}

export interface TextToSpeechProvider {
  synthesize(text: string): Promise<AudioChunk[]>;
}

export class MockSttProvider implements SpeechToTextProvider {
  async *transcribe(chunks: AsyncIterable<AudioChunk>): AsyncIterable<TranscriptChunk> {
    let i = 0;
    for await (const chunk of chunks) {
      i += 1;
      yield {
        text: `segment_${i}_at_${chunk.timestampMs}`,
        isFinal: i % 3 === 0,
        confidence: 0.8
      };
    }
  }
}

export class MockLlmProvider implements LlmProvider {
  async *generate(history: ChatTurn[]): AsyncIterable<LlmChunk> {
    const prompt = history.map((h) => `${h.role}:${h.content}`).join(" | ");
    const message = `Réponse simulée pour: ${prompt}`;
    for (const token of message.split(" ")) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      yield { token: `${token} `, done: false };
    }
    yield { token: "", done: true };
  }
}

export class MockTtsProvider implements TextToSpeechProvider {
  async synthesize(text: string): Promise<AudioChunk[]> {
    const frameCount = Math.max(1, Math.ceil(text.length / 40));
    return Array.from({ length: frameCount }).map((_, idx) => ({
      pcm16: new Int16Array(1600),
      sampleRateHz: 16000,
      timestampMs: Date.now() + idx * 20
    }));
  }
}
