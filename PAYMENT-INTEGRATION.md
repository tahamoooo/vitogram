# VitoGram payment integration handoff

## Available now
- User and admin authentication, roles and SQLite persistence run on the server.
- Admin can credit Stars to a user account.
- Gift orders validate the current Stars balance and reserve/debit Stars atomically.
- Cancelling an uncompleted gift order refunds Stars and records a refund transaction. Completing an order updates the related transaction status.
- The admin can review and change order status.

## External payment still required
No merchant credentials or payment provider API were included in the supplied project. Therefore card/bank payments are not simulated or marked as successful. To enable real-money top-ups, integrate a provider on the server:

1. `POST /api/payments/iran/create` — authenticated user, server-validated product and amount, idempotency key.
2. `POST /api/payments/iran/callback` — verify provider signature/status, amount and transaction ownership server-side.
3. Credit Stars only after verified settlement; make callback processing idempotent and record a transaction.

## Premium
The admin panel can set a user's premium expiry. Automatic user-side purchase/redeem with 300 Stars and bank gateway activation are not enabled until the business/payment rules and provider credentials are supplied. Do not place merchant secrets or privileged tokens in browser JavaScript.
