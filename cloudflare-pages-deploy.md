# Pines Point landing page releases

Use the existing private yennie-dee/pines-point origin. Review and commit the landing page and deployment configuration on main. Keep credentials and local data out of Git. The deploy command builds, backs up the tested commit, checks GitHub and then runs Wrangler. This project is separate from the barn checklist.

1. **Install Wrangler:**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare:**
   ```bash
   wrangler login
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## Build Configuration

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 18 or higher
