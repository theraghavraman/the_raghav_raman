# the_raghav_raman

My portfolio site: https://theraghavraman.github.io/the_raghav_raman/

It's a single static page, with no framework and no build step. All the content is in `index.html`, so it reads fine without JavaScript. The 3D background is an extra layer on top. It uses Three.js when the CDN is reachable, falls back to a small WebGL renderer of its own when it isn't, and shows a static SVG when there's no WebGL at all. It also switches off if you've asked your system for reduced motion, or if you hit Pause.

To run it locally:

```bash
git clone https://github.com/theraghavraman/the_raghav_raman.git
python3 -m http.server 8000 --directory the_raghav_raman
```

Edit `index.html` and reload. Pushing to `main` publishes it through GitHub Actions.
