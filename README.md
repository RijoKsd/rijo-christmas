# Rijo Christmas

A 3D Christmas gift you can send to anyone. A wrapped box falls open to show a snow globe with a lit tree, a village, a toy train and Santa's sleigh.

Live site: https://rijo-christmas.netlify.app/

## Send it to someone

Add their name after the `#`. Your name is optional:

    https://rijo-christmas.netlify.app/#Anna
    https://rijo-christmas.netlify.app/#Anna--Sam   (from Sam)

The countdown comes from the visitor's clock, so the same link works again next year.

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22.12 or newer.

    npm install
    npm run dev       # opens the site while you change it
    npm run build     # makes the finished site in dist/
    npm run preview   # shows the finished site

## Built with

[Vite](https://vite.dev/) and [Three.js](https://threejs.org/), in plain JavaScript.

## Folders

    index.html          the page
    count-*.html        the private count page
    public/             files copied as they are: share pictures, Netlify rules
    src/
      main.js           starts here: words first, then the 3D
      experience.js     loads the 3D parts in order
      config.js         your name and the wishes
      state.js          values shared between the parts
      loop.js           runs on every frame
      scene/            the red room, lights, reflections, camera
      globe/            everything in the snow globe: tree, village, train, Santa
      gifts/            the big gift box and the five small gifts
      particles/        snow and sparks
      show/             opening gifts, shaking, Santa ride, name in lights
      render/           glow, picture quality, screen size
      ui/               names, buttons, countdown, touch, share form
      audio/            music
      services/         visitor count
      count/            the count page's script and style
      styles/           page styles
      utils/            small helpers

## Change it

The sender's name and the wishes are in `src/config.js` (`FROM` and `WISHES`). To update the live site, run `npm run build` and upload everything inside `dist/` on the Deploys page of the Netlify project.

The count page's address is private. Keep this repository private, or remove `count-*.html` first.
