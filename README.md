# Agent conversationnel multimodal voix temps réel (prototype stage)

Ce dépôt propose une base **TypeScript/Node.js** pour développer, comparer et évaluer un agent IA vocal en temps réel, selon votre cahier des charges.

## 1) Objectifs du stage

- Construire un pipeline vocal temps réel: **Audio → STT → LLM (streaming) → TTS**.
- Mesurer la qualité et la performance: latence, cohérence, hallucinations, robustesse.
- Comparer plusieurs modèles (OpenAI, Anthropic, Gemini, open source local) avec critères homogènes.
- Ajouter un mode multilingue, avec un focus sur la **langue arabe** (prompts système et évaluation dédiée).

## 2) Architecture proposée

```txt
[Microphone / WebRTC]
        ↓
[STT Provider]   (Whisper / Google STT / etc.)
        ↓
[VoiceAgent Orchestrator]
        ↓
[LLM Provider]   (GPT-4o / Claude / Gemini / Mistral...)
        ↓
[TTS Provider]   (ElevenLabs / Google / pyttsx3)
        ↓
[Speaker / Client web]
```

### Dossiers clés

- `src/providers.ts`: interfaces STT/LLM/TTS + implémentations mock.
- `src/prompts.ts`: prompts système multilingues (fr/ar/en).
- `src/voiceAgent.ts`: orchestration asynchrone d'un tour de conversation + choix de langue.
- `src/evaluation.ts`: fonctions de scoring qualitatif.
- `docs/cahier-des-charges.md`: version structurée du cahier des charges + plan d'exécution.

## 3) Choix techniques recommandés

### Langage

- **TypeScript (Node.js)** pour le cœur temps réel et l'intégration SDK.

### APIs / modèles à benchmarker

- OpenAI GPT-4o (multimodal + faible latence)
- Claude Sonnet/Haiku (qualité raisonnement, style conversationnel)
- Gemini (voice-first selon offre)
- Stack locale: Whisper + Mistral/Llama + moteur TTS local

## 4) Métriques et benchmark

Chaque tour de conversation renvoie:

- `sttLatencyMs`
- `llmFirstTokenMs`
- `llmFullResponseMs`
- `ttsLatencyMs`
- `endToEndLatencyMs`

Qualité manuelle (0 à 10):

- Exactitude factuelle
- Pertinence
- Fluidité naturelle
- Détection d'incertitude

## 5) Gestion des risques

- **Hallucinations**: prompt de sécurité + règles de citation + fallback « je ne sais pas ».
- **Perte de contexte**: mémoire résumée + fenêtre glissante de contexte.
- **Dérive conversationnelle**: garde-fous thématiques et politiques de refus.
- **Erreurs STT**: correction légère côté LLM + confirmation utilisateur sur termes sensibles.

## 6) Lancement rapide

```bash
npm install
npm run build
npm test
npm run dev
```

Le mode `dev` exécute un scénario simulé (microphone/LLM/TTS mock) pour valider le pipeline.

Par défaut, la démonstration démarre en **arabe** (`AGENT_LANGUAGE=ar`). Vous pouvez aussi utiliser `fr` ou `en`.

## 7) Prochaines étapes conseillées

1. Brancher un vrai STT (Whisper API ou Google Speech-to-Text).
2. Ajouter un provider LLM réel avec streaming token.
3. Brancher un TTS réel.
4. Ajouter une interface WebSocket/WebRTC côté front.
5. Instrumenter les benchmarks et exporter les résultats CSV/JSON.

