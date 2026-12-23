# Cloudflare Workers AI setup for VitoGram

1. Revoke the API token that was pasted into chat and create a replacement token with the required Workers AI permissions.
2. In your hosting provider's server environment settings, add:
   - `CF_API_TOKEN` = the replacement token
   - `CF_ACCOUNT_ID` = your Cloudflare account ID
   - `CF_AI_MODEL` = `@cf/meta/llama-3.1-8b-instruct` (or another model enabled for your account)
3. Restart the Node.js service.
4. Check `GET /api/support/availability`; `ai_configured` should be `true`.
5. Send a test message through the support widget.

The API token is read only by `server.js`. Do not add it to HTML, browser JavaScript, or any public file. Human support endpoints remain available if AI is not configured or is temporarily unavailable.

Cloudflare REST endpoint used by the backend:
`https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/ai/run/{MODEL}`
