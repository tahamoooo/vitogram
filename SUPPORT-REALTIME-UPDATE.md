# VitoGram Human Support — Live Updates

- User ticket messages and operator replies are stored in SQLite (`support_messages`, `support_replies`).
- The user support widget refreshes the active ticket every 3.5 seconds and displays new operator replies without navigating away.
- The admin Support section refreshes incoming messages every 4 seconds and shows a new-message notice. Browser notifications are used when permission is granted.
- Operators explicitly turn availability on/off in Admin → Support. The server refreshes operator presence every 15 seconds; stale presence expires after 45 seconds. Closing or navigating away marks the operator offline when the browser can send the page-hide request.
- This implementation uses authenticated HTTP polling rather than a persistent WebSocket connection. It is near-real-time and works with the existing Node HTTP server without adding infrastructure.

## Deployment

Deploy the updated `server.js`, `admin.js`, `admin.html`, `panel.css`, and `support-widget.js` together. The presence table is created automatically on startup; no destructive database migration is required. Keep the existing SQLite database and `uploads/support` directory.
