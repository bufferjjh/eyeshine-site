# EYESHINE

Project site and Field Notes for an independent PC game. The three paintings are lighting studies. EB Garamond and IBM Plex Sans are bundled with their licenses.

## Preview

Use Node 22.16.0 and Python 3. No package installation is needed. From the repository root, with an unused preview directory, run

```
node build.mjs
node -e "require('node:fs').cpSync('dist','preview/eyeshine-site',{recursive:true})"
python -m http.server 8000 --bind 127.0.0.1 --directory preview
```

Open http://127.0.0.1:8000/eyeshine-site/ and repeat the build and copy after changes.

## Publish

The Publish workflow runs on main pushes and manual dispatch. GitHub Pages receives only dist. Keep the Pages source set to GitHub Actions.
