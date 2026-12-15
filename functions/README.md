# Comments backend

The comment system runs on Cloudflare Pages Functions and stores data in D1.

## Routes

- `GET /api/comments?page=/blog/post-path`
- `POST /api/comments`

## Cloudflare setup

1. Create the D1 database:

   ```bash
   npx wrangler d1 create sendyyeah
   ```

2. In the Cloudflare Pages project, open **Settings → Bindings** and add a **D1 database** binding:

   - Variable name: `COMMENTS_DB`
   - Database: `sendyyeah`
   - Add it to both Production and Preview environments.

3. Apply the schema:

   ```bash
   npx wrangler d1 execute sendyyeah --remote --file=functions/schema.sql
   ```

   If the database was created before the visitor URL field was added, also run:

   ```bash
   npx wrangler d1 execute sendyyeah --remote --file=functions/migrations/001_add_website_url.sql
   ```

4. Add an `IP_HASH_SALT` secret in **Settings → Variables and Secrets**. A long random string is enough; it is only used to hash visitor IP addresses for rate limiting.

5. Create a Cloudflare Turnstile widget for `sendyyeah.com` with action `comment`. Add:
   - `TURNSTILE_SITE_KEY` as a normal environment variable. It is public and must be available during the Pages build.
   - `TURNSTILE_SECRET_KEY` as a secret for the Pages Function.

   Add both to Production and Preview if comments are enabled there.

6. Deploy the site as usual. Pages automatically picks up files in the `functions/` directory.

## Local development

Run the site and the comments API together with:

```bash
npm start
```

The start script creates a local `wrangler.toml` if needed, applies the D1 schema locally, builds the static site, and serves it with Wrangler at `http://localhost:8788`. The local database persists in `.wrangler/state`.

Turnstile verification is skipped for `localhost` when no Turnstile secret is configured. To test Turnstile locally, provide a test site key and secret in the environment before running `npm start`.

To reset local comments, delete `.wrangler/state` and run `npm start` again.

For the Docusaurus-only dev server without the comments API, use:

```bash
npm run start:site
```

`wrangler.toml` is ignored by git and is only for local testing. Production uses the D1 binding and secret configured in the Cloudflare Pages dashboard.

## Configuration

- Blog posts: comments are enabled by default. Set `comments: false` in frontmatter to disable them.
- Docs: comments are disabled by default. Set `comments: true` in frontmatter to enable them.
- Project or custom pages: render `<Comments />` on the page where comments should appear.

Comments are auto-published. The `status` column is ready for moderation later, but the API currently reads and writes `approved` comments.
