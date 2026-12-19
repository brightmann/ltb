# ltb blog content

Posts are Markdown files in `posts/`. Add the Markdown file and an entry to `posts/index.json` in the same commit. Choose a new positive numeric `id` and keep it unchanged so existing `/article/ID` links keep working. Use a date in ISO format (`YYYY-MM-DD` or UTC timestamp). Give each post a short `description` for list and RSS previews. Only files listed in `index.json` are published; do not add private drafts or credentials to this public repository.

Example entry (not published):

```json
{
  "id": 1,
  "title": "My first post",
  "date": "2026-01-01",
  "file": "first-post.md",
  "description": "A short preview.",
  "category": "Notes",
  "tags": ["Markdown"],
  "cover": "/images/my-cover.jpg"
}
```

Content is embedded when the site builds. Posts appear newest first. There is no web admin, database or public publishing API, and reader comments, likes and view counts are not stored. The original Java backend is not required. Commit changes to the Cloudflare production branch to rebuild the site.

For a local build: run `npm ci`, then `npm run build`. For Cloudflare Workers Builds set Node 22, `NEXT_PUBLIC_SITE_URL` to the site's HTTPS URL, build command `npm run build:cloudflare`, and deploy command `npm run deploy:cloudflare`. The site needs no paid add-ons or API credentials from the repo.
