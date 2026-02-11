import { EvaluationScore } from "./types.js";

export function averageScore(score: EvaluationScore): number {
  const values = [score.factuality, score.relevance, score.fluency, score.uncertaintyHandling];
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function scoreLabel(value: number): "Excellent" | "Correct" | "Risque" {
  if (value >= 8) return "Excellent";
  if (value >= 5) return "Correct";
  return "Risque";
}
