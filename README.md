# Rijo Christmas

A 3D Christmas gift you can send to anyone. A wrapped box falls open to show a snow globe with a lit tree, a village, a toy train and Santa's sleigh.

Live site: https://rijo-christmas.netlify.app/

## Send it to someone

Add their name after the `#`:

    https://rijo-christmas.netlify.app/#Anna
    https://rijo-christmas.netlify.app/#Anna--Sam   (from Sam)

## Built with

HTML, CSS and JavaScript, with [Three.js](https://threejs.org/) for the 3D. There is no build step.

## Files

- `index.html`: the whole site
- `gift.jpg`: the picture shown when the link is shared
- `preview.jpg`: an older preview picture
- `_redirects`: Netlify rules for the visitor count
- `count-*.html`: the private count page. Keep this repository private, or remove this file first.

## Change it

The sender's name and the wishes are near the top of the main script in `index.html` (`FROM` and `WISHES`). To update the live site, upload these files on the Deploys page of the Netlify project.
