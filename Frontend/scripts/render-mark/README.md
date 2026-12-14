# Hero mark render

`public/assets/mark/frame.webp` and `core.webp` are rendered offline from
`render.html` (three.js, physically based materials, a custom dark studio
environment), so the site ships two small images instead of a 3D runtime.

To re-render:

1. In a scratch folder: `npm i three@0.170.0`, then copy `render.html` and `grab.js` there.
2. Run headless Chrome and pipe the DOM into the grabber:

```
chrome --headless=new --allow-file-access-from-files --use-angle=swiftshader \
  --enable-unsafe-swiftshader --virtual-time-budget=30000 \
  --dump-dom file:///<scratch>/render.html | node grab.js
```

3. Copy `frame.webp` and `core.webp` into `public/assets/mark/`.
