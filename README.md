# DoorLine Manufacturers - Next.js 14 SEO Website

Pages: Home, Products (with categories), Product detail, About, FAQ, Contact Us, /admin.

## Run locally
npm install && npm run dev

## Deploy (GitHub -> Vercel)
1. Push this folder to your GitHub repository.
2. In Vercel: Add New Project, import the repository, Deploy.
3. Project Settings > Environment Variables: NEXT_PUBLIC_SITE_URL = https://your-domain.com
4. Admin saving (required): Project > Storage > create an Upstash Redis (KV) database and connect it to the project. KV_REST_API_URL and KV_REST_API_TOKEN are added automatically. Redeploy.
5. Admin image upload: Storage > create a Blob store and connect it (BLOB_READ_WRITE_TOKEN is added automatically). Redeploy.
6. Open /admin and log in.

## Images
Put images in /public/images and enter the path in the admin, for example /images/file-name.jpg

## Security
Set ADMIN_USER, ADMIN_PASS and AUTH_SECRET in Vercel environment variables to override the defaults in the code.

## AI Product Writer (optional)
Add ANTHROPIC_API_KEY (from console.anthropic.com) in Vercel Environment Variables and Redeploy. In the admin, open a product and click Write draft with AI. Review the draft before saving.

## Security
- No passwords or API keys are stored in the code. Every secret lives only in Vercel > Settings > Environment Variables: ADMIN_USER, ADMIN_PASS (10+ characters), AUTH_SECRET (24+ random characters), KV_REST_API_*, BLOB_READ_WRITE_TOKEN, ANTHROPIC_API_KEY. Only NEXT_PUBLIC_SITE_URL is public (it is just the web address).
- The admin login locks an IP for 15 minutes after 5 wrong attempts; the contact form allows 8 sends per hour per IP.
- HTTPS is enforced (HSTS plus a redirect), and the site sends a Content-Security-Policy. If a new outside script or font ever stops working, add its address in next.config.js (csp list).
- Delete / replace buttons in /admin use the website's own popup (lib/dialog.js), not the browser box.
