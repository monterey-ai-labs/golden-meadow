# Golden Meadow

**[Name a puppy and play fetch](https://opentoken2.vercel.app/remix/golden-meadow)** · [Play in the snow](https://opentoken2.vercel.app/remix/golden-meadow#puppy=Flurry&weather=snow&speed=150&ball=blue) · [Play the original](https://opentoken2.vercel.app/p/golden-meadow)

Six English Cream golden retrievers have a whole hillside to themselves. Click or tap anywhere to throw a ball, or leave it running and watch the puppies chase each other through the grass. The controls fade away after a few seconds.

Choose **Share your meadow** to send someone a link with your puppy’s name, the weather, the speed and the ball color.

## Controls

Move the pointer or tap to bring the controls back. Press F for full screen, M for wind and birds, Space to pause, or Enter to toss the ball. Sound starts off.

## Changing it

[![Contribute on OpenToken](https://opentoken2.vercel.app/badge/monterey-ai-labs/golden-meadow.svg)](https://opentoken2.vercel.app/contribute/monterey-ai-labs/golden-meadow)

Try letting a second puppy race for the ball. Choose **Build on this** below the meadow to open your idea in Codex or Claude Code. Keep a separate version in `remixes/<name>/index.html` and [test it before opening a pull request](AGENTS.md).

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repo root and open `http://127.0.0.1:8000/`. The site uses plain JavaScript and a low-resolution canvas.

- [`dogs.js`](dogs.js) sets the routes and runs fetch.
- [`meadow-settings.js`](meadow-settings.js) handles the name, weather, speed and ball color.
- [`sprites.js`](sprites.js) lines up the paws and muzzles in two sheets of animation frames.
- [`scenery.js`](scenery.js) draws the landscape, grass, sunlight, butterflies, and birds.
- [`sounds.js`](sounds.js) makes the optional ambience in the browser.

## Making it your own

OpenToken can show a personalized meadow in an iframe using `index.html#ot=1`. After the meadow sends `opentoken:ready`, its parent can send a message like this to the game window.

```js
frame.contentWindow.postMessage({
  type: 'opentoken:settings',
  values: { puppy: 'Mango', weather: 'fireflies', speed: 75, ball: 'yellow' }
}, 'https://opentoken-projects.vercel.app')
```

Choose sun, snow or fireflies, a speed between 50 and 200 percent, and a red, yellow, blue or violet ball. The puppy’s name can be up to 16 characters. These changes last only while the page is open. The ordinary game ignores messages.
