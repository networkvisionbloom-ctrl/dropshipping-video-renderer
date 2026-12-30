# Dropshipping Video Renderer v1.0.0

A starter Remotion project for 9:16 product showcase videos.

## Included
- 1080x1920, 30 FPS, 14 seconds
- Four scenes: Intro, Details, Showcase, CTA
- Fade-up text and gentle product image zoom
- Optional voice and music file props
- Manual GitHub Actions render workflow

## Push from Termux
Extract the ZIP, enter the project folder, then run:

```bash
git init
git branch -M main
git add .
git commit -m "Initial Remotion video engine"
git remote add origin https://github.com/networkvisionbloom-ctrl/dropshipping-video-renderer.git
git push -u origin main
```

If `origin` already exists:
```bash
git remote set-url origin https://github.com/networkvisionbloom-ctrl/dropshipping-video-renderer.git
git push -u origin main
```

## Test in GitHub
1. Open the repository's Actions tab.
2. Select "Render Product Video".
3. Press "Run workflow".
4. Download the `product-showcase-test` artifact when complete.

## Product data
Edit `public/product.json`. Replace the sample title, category, price, sizes, store name, CTA and image URL. `imageUrl` must be publicly reachable by the cloud runner. Optional audio paths should point to files included in `public/`.

## Not connected yet
Munna Shop API, Edge TTS generation, Netlify deployment and CloudTube publishing are intentionally not included in this first working render milestone.

Do not commit API keys, customer data, or private credentials. Review Remotion's license before commercial deployment: https://www.remotion.dev/license
