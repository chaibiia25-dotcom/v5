import "dotenv/config";

import { MockLlmProvider, MockSttProvider, MockTtsProvider } from "./providers.js";
import { SupportedLanguage } from "./prompts.js";
import { VoiceAgent } from "./voiceAgent.js";
import { AudioChunk } from "./types.js";

async function* fakeMicrophoneInput(totalChunks: number): AsyncIterable<AudioChunk> {
  for (let i = 0; i < totalChunks; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 15));
    yield {
      pcm16: new Int16Array(1600),
      sampleRateHz: 16000,
      timestampMs: Date.now()
    };
  }
}

async function main(): Promise<void> {
  const language = (process.env.AGENT_LANGUAGE as SupportedLanguage | undefined) ?? "ar";
  const agent = new VoiceAgent(new MockSttProvider(), new MockLlmProvider(), new MockTtsProvider(), {
    language
  });

  const turn = await agent.runTurn(fakeMicrophoneInput(9));

  console.log("=== Réponse texte ===");
  console.log(turn.textResponse);
  console.log(`=== Langue active: ${language} ===`);
  console.log("=== Metrics (ms) ===");
  console.table(turn.metrics);
  console.log(`Frames audio générées: ${turn.audioResponse.length}`);
}

main().catch((error: unknown) => {
  console.error("Erreur fatale:", error);
  process.exitCode = 1;
});
