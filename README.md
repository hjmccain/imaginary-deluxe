<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1_xPHF3foUZK5TgWyEdSyKDnoag9LZdky

## Run Locally

**Prerequisites:**  Node.js 19+ (Node 20+ required for Netlify dev)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key

3. Run the app:
   ```bash
   npm run dev           # Regular Vite dev server (works with Node 19+)
   npm run dev:netlify   # With Netlify functions (requires Node 20+)
   ```

### Troubleshooting

**Getting "URL.canParse is not a function" error?**
- You need Node 20+ for `netlify dev`
- Use `npm run dev` instead (works with Node 19+)
- See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for details

## Features

- **Dual-mode content loading**: Client-side (dev) or serverless functions (production)
- **Image optimization**: Automatic WebP conversion and lazy loading
- **Netlify serverless functions**: Fast, cached content delivery
- **Responsive design**: Works on all devices
- **Tailwind CSS**: Utility-first styling

## Documentation

- [SERVERLESS_SETUP.md](SERVERLESS_SETUP.md) - Serverless function setup
- [PERFORMANCE.md](PERFORMANCE.md) - Performance optimizations
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Common issues and fixes
