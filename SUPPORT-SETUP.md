# VitoGram Support Setup

## AI support
The embedded AI chat calls `/api/support/ai`. It does not generate demo replies. Configure `LLM_API_KEY`, `LLM_API_URL` (optional) and `LLM_MODEL` in the server environment or `.env` file. Keep the key server-side; never put it in browser JavaScript. Until configured, the widget reports that AI support is unavailable and directs users to human support.

## Human support
Human support requires a signed-in VitoGram user account. Tickets and replies are stored in the existing SQLite database (`support_messages` plus the additive `support_replies` table). Operators sign in using the private staff route `/auth.html?mode=admin`, then open the Support section in the admin panel and reply to tickets. Set `SUPPORT_HUMAN_ONLINE=true` only while an operator is available; otherwise leave it false. User image attachments accept PNG/JPEG/WebP up to 2 MB and are stored under `uploads/support/`. Back up this folder together with the SQLite database.

## Downloads
The Android card retains the APK URL already present in the project (`https://download.vitogram.ir/base.apk`). iOS and Windows remain marked as coming soon because no official installer or App Store URL was present in the supplied project.

## Support widget refresh (v3.2)

The floating widget now includes a branded online indicator, minimize/close controls, quick-start prompts, mobile full-screen layout, unread indicator, and safer duplicate-send prevention for AI requests. Existing AI replies continue to come only from the configured server-side LLM endpoint. Human support remains authenticated ticket/reply messaging with image attachments and 3.5-second polling; it is not a WebSocket connection. The project does not currently implement message read receipts or live operator typing indicators, so the interface does not claim those states.

Deploy `support-widget.js` and `support-widget.css` with the existing server and admin files. Configure `LLM_API_KEY` on the server to enable AI. Keep `SUPPORT_HUMAN_ONLINE`/operator presence accurate.
