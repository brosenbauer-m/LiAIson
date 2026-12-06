-- Migration: inspire_usage
-- Owner decision 2026-12-06: "Get inspired" in the Vault and "Answer What
-- People Ask" in Echoes — a short questionnaire whose questions are made by
-- AI from what the Vault already holds (and, for Echoes, what visitors asked
-- about). Paid per round by the owner, like Optimize Text. One new feature in
-- the AI usage log.

begin;

alter table public.ai_usage drop constraint if exists ai_usage_feature_check;
alter table public.ai_usage add constraint ai_usage_feature_check
  check (feature in ('chat', 'topic', 'insight', 'echo', 'search', 'index', 'similarity', 'proofread', 'similarity_topic', 'voice_transcribe', 'voice_speech', 'inspire'));

commit;
