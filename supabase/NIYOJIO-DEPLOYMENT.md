# NIYOJIO staging and deployment

The active frontend is Vite/React. Marketplace accounts and records use Supabase Auth and Postgres row-level security. There are no fake marketplace accounts or transactions. The historical 2025 listing archive is read-only, and course bookmarks are session-only. The Edge Function is a liveness endpoint, not a checkout or settlement API.

**Release gate:** Do not launch or collect private data until an isolated Supabase staging project passes the checks below. The Make connection card is not proof of API reachability or of an applied migration. Do not run `db reset` against a hosted environment.

## 1. Provision and test the database

1. Confirm that the intended Supabase project's Auth and REST endpoints respond from the deployment environment. Do not paste project settings, credentials, session tokens, or request headers into logs or chat.
2. Test on a clean local Supabase stack or a disposable staging project. Apply the two `supabase/migrations` files in order using your approved Supabase CLI or CI migration flow. These are baseline migrations for an empty marketplace schema; inspect and back up any target with existing marketplace tables first. Run the regression suite with `psql -v ON_ERROR_STOP=1 -f supabase/tests/marketplace.sql` using a privileged connection to the **disposable** database. It rolls its sample records back.
3. In a separate staging concurrency test, accept two different candidates at the same time for one remaining position. Check that there is exactly one contract and one additional filled position. Also test Auth, Storage, Realtime and permissions over HTTP; the SQL suite does not run those services.
4. After staging sign-off, apply through the same audited migration flow in production and redeploy the `server` Edge Function from Make settings. Keep the `niyojio_private` schema out of Supabase's exposed schemas.

## 2. Configure Auth and the frontend

- Enable email/password sign-up and required email confirmation. Configure SMTP, rate limits, CAPTCHA if needed, and a server-enforced minimum password length of 12 characters.
- Set the Supabase Auth Site URL and redirect allow list to the exact release and approved staging URLs. The frontend uses the current origin and path as its email confirmation/recovery redirect. Match the project configuration to the deployed frontend; never broadly allow redirect origins in production.
- The Make app defaults to its connected Supabase configuration. A separate Vite deployment may set **both** `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. These are browser-visible settings; never use a secret or service-role key in `VITE_*` variables, browser code, or committed files.
- Build with `pnpm exec tsc --noEmit && pnpm build`, and deploy `dist/` over HTTPS.

### Administrator enrollment

An operator should provision a **separate** Auth account with a verified email and no marketplace role/name metadata. Confirm its UUID in the Supabase dashboard before running the following via a privileged database connection. This intentionally fails if the account already has a marketplace role; don't convert a student or business into an admin. The browser cannot assign roles.

```sql
insert into public.users(id, role)
select id, 'admin'
from auth.users
where id = '<operator-verified-auth-uuid>'::uuid
  and email_confirmed_at is not null
returning id;
```

Confirm exactly one row was created. Limit admin access to approved operators and require MFA as part of your production access policy; the app does not currently enforce MFA or record a dedicated moderation audit trail.

## 3. Staging acceptance checklist

- Register a student and a business. Verify confirmation, session restore, sign-out, recovery, invalid-link handling, and that a changed profile or preference survives reload. Try a suspended account and confirm it cannot read or mutate private data.
- As a business, publish, edit, and close a project. Confirm an anonymous visitor never sees closed, expired, full, or moderated projects. As a student, save/unsave a listing and submit an application. Check duplicate submissions and cross-business/cross-student restrictions.
- Accept an applicant, exchange messages in separate browsers, then submit and approve deliverables. Verify unread counts and participant-only access. Approval must not create a captured payment, settle a contract, or issue a certificate.
- As an administrator, test verification and moderation. As a non-admin, confirm direct calls to both admin RPCs are denied. Verify the resumes bucket is private; test access to a different user's path using a test PDF only.

## Not enabled in this release

- **Razorpay checkout, refunds, payouts and automated certificates.** Before enabling them, implement server-side order creation from locked contract amounts, verify webhook signatures against the raw body, reconcile events against provider amounts/currency/order IDs, and persist idempotent event processing. Define the distinction between capture and actual settlement, and define certificate revocation for refunds. Add provider sandbox tests and operator approval. Provider secrets belong in server-side Supabase secrets only.
- **Resume upload UI, milestone management, reviews, reports and public certificate verification.** Some of these have baseline tables or policies but no end-to-end workflow.
- Workspace and administration queries display bounded sets of recent records. Add server-backed pagination, exact aggregate counts, moderation audit trails, monitoring, and applicable privacy/retention controls before a production launch.
