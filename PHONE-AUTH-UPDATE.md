# VitoGram 2.2 — Iran phone authentication update

## Changes
- Reworked the existing phone sign-in step in `auth.html`; the Google OAuth link and password/email flow remain intact.
- Iran (+98) is preselected and displayed with the Iranian flag. Users enter only their national mobile number.
- Client and server normalize Persian, Arabic-Indic, and Latin digits.
- Accepted input examples include `09121234567`, `9121234567`, and `+989121234567`; all are stored/processed as `+989121234567`.
- Invalid or incomplete Iranian mobile numbers are rejected server-side.
- Added a separate OTP screen, edit-number action, and 60-second resend countdown.
- Development OTP remains `1234`; production OTP continues to be generated server-side and delivered using configured SMS credentials.
- OTP verification accepts Persian/Arabic-Indic digits as well.

## Verification performed
- `node --check auth.js`
- `node --check server.js`
- Started the Node server with a temporary isolated SQLite database.
- Confirmed successful OTP sends for Latin, Persian, and Arabic-Indic input formats.
- Confirmed successful verification with Persian OTP digits and canonical phone `+989121234567`.
- Confirmed a session cookie is issued after successful verification.
- Confirmed invalid phone input is rejected with HTTP 400.

## External services
Google OAuth is unchanged. Production SMS delivery still requires valid Twilio environment variables. The development code `1234` is not used in production.
