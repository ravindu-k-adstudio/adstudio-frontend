# AdStudio AI and billing contract

- `POST /api/ai-ads/generate` reserves one `aiGenerationCredits` from an active paid monthly subscription.
- One AI provider call produces one original image. The frontend/Canvas creates three additional editable compositions from that same image. The four displayed choices are original + three variations.
- `GET /api/ai-ads/:generationId` polls the generation job and returns `remainingGenerations`.
- Failed jobs refund the reserved generation credit once.
- `POST /api/user/consume` charges one `downloadCredits` for each download or share action. It does not treat the first export specially.
- `GET /api/user/usage` returns both balances and the subscription period.
- `POST /api/user/dev/activate-plan` exists only for local development, with `NODE_ENV=development` and `ENABLE_LOCAL_TEST_CREDITS=true`.

Plans: Starter $10 = 20 generation rounds + 20 download/share actions; Grow $29.99 = 50 + 50; Scale $100 = 200 + 200. The backend is authoritative for all counters and verifies the paid period. Previewing, switching options, editing and saving do not consume download/share credits.
