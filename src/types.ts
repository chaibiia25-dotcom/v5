export type AudioChunk = {
  pcm16: Int16Array;
  sampleRateHz: number;
  timestampMs: number;
};

export type TranscriptChunk = {
  text: string;
  isFinal: boolean;
  confidence?: number;
};

export type ChatTurn = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type LlmChunk = {
  token: string;
  done: boolean;
};

export type Metrics = {
  sttLatencyMs: number;
  llmFirstTokenMs: number;
  llmFullResponseMs: number;
  ttsLatencyMs: number;
  endToEndLatencyMs: number;
};

export type EvaluationScore = {
  factuality: number;
  relevance: number;
  fluency: number;
  uncertaintyHandling: number;
  notes?: string;
};
