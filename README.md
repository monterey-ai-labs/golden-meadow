# Golden Meadow

Six English Cream golden retrievers have a whole hillside to themselves. Click or tap anywhere to throw a ball, or leave it running and watch the puppies chase each other through the grass. The controls fade away after a few seconds.

## Controls

Move the pointer or tap to bring the controls back. Press F for full screen, M for wind and birds, Space to pause, or Enter to toss the ball. Sound starts off.

## Running locally

Run `python3 -m http.server` from the parent folder and open `http://localhost:8000/golden-meadow/`. The site uses plain JavaScript and a low-resolution canvas.

- `dogs.js` sets the routes and runs fetch.
- `sprites.js` lines up the paws and muzzles in two sheets of animation frames.
- `scenery.js` draws the landscape, grass, sunlight, butterflies, and birds.
- `sounds.js` makes the optional ambience in the browser.

## Making it your own

OpenToken can show a personalized meadow in an iframe using `index.html#ot=1`. After the meadow sends `opentoken:ready`, its parent can send a message like this to the game window.

```js
frame.contentWindow.postMessage({
  type: 'opentoken:settings',
  values: { puppy: 'Mango', weather: 'fireflies', speed: 75, ball: 'yellow' }
}, 'https://opentoken-projects.vercel.app')
```

Choose sun, snow or fireflies, a speed between 50 and 200 percent, and a red, yellow, blue or violet ball. The puppy’s name can be up to 16 characters. These changes last only while the page is open. The ordinary game ignores messages.
