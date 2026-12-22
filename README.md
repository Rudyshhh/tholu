# Tholu

**Hold the puppet. Move the lamp. Then walk round and see your shadows.**

A small WebXR piece about standing behind the cloth of a shadow puppet theatre. You hold a painted leather puppet on its stick between a flickering oil lamp and the screen. Close to the lamp its shadow is huge and soft; pressed to the cloth it is small, sharp and full of colour. With nothing but that, you play a tiny tale about a deer, a tiger and the moon. Then you walk round to the front and watch your own performance as the audience saw it.

![Tholu](cover.jpg)

**Open it:** in a headset's browser (press Enter VR), or on any computer or phone. This folder is the whole site: `index.html`, `app.js` and the `fonts` folder. It takes three to four minutes, and "Do it for me" plays any step for you.

1. **Lamp.** Bring a small flame to the hanging lamp, and the cloth lights up.
2. **Shadow.** Take the dancer to the lamp, then press her to the cloth. Take the second stick and make her dance.
3. **Tale.** A small deer meets a tiger: she cannot fight, but her shadow can grow. It gets dark, and the moon is only a hole in a blue leather sheet: carry the lamp one way and the moon walks the other way, over the lotuses. Last, the gap in the thorns is low, so she has to be small.
4. **Front.** Walk round. Your show is played back from the audience's side.

## Controls
| | Headset | Mouse | Touch |
|---|---|---|---|
| Move the puppet | Take the stick with the trigger, or a pinch, then move your hand | Move the mouse | Drag |
| Nearer to the lamp or the cloth | Pull your hand towards you, or reach out. The thumbstick helps | Wheel, or the slider | Pinch, or the slider |
| Arm stick | The other hand, trigger or pinch | Move the mouse (in the dancing step) | Drag |
| Carry the lamp | Trigger or pinch, then move your hand | Hold the button and drag | Drag |
| Without a mouse | | Arrow keys or WASD | |

## How it is made
Everything is code: no downloaded models, pictures or recordings.

- `src/shadow.js` is the heart of it. The shadows are geometry, not a picture of a shadow. Every leather part is drawn a second time, carried along straight lines from the flame onto the plane of the cloth, and multiplies the light that gets through, so coloured leather throws coloured light and a hole throws lamplight. The flame has a size, so each part is blurred by the width its penumbra would really have at that distance. The result is one picture of the cloth. The back of the cloth, the front of the cloth, the small "What the audience sees" cloth and the replay all just read it.
- `src/art.js` and `src/cut.js` draw the puppets when the page opens: a dancer, a drummer, a deer and her mother, a tiger, a peacock, a tree, a thorn hedge, water, lotuses, the night sheet and the five letters of the name, each with its painted patterns and its rows of punched holes.
- `src/puppets.js` hangs the parts on joints. Loose limbs swing like small pendulums when you move, and the arm on its own stick bends at the shoulder and the elbow to follow your hand.
- `src/tale.js` is the order of the evening, the rules of each step, and the recording that is played back at the end. `src/stage.js` builds the booth, the lamp, the village and the audience, `src/sound.js` makes every sound from oscillators and noise, and `src/app.js` turns mouse, touch, controllers and hands into the same few wishes.

A whole view is about ten draw calls and 43,000 triangles. Headsets and phones get a slightly smaller shadow picture.

## Tested
From start to finish, with no console errors: with an emulated Quest 3 (IWER) and its controllers, and again with its emulated bare hands; with mouse input on a desktop-sized page; and with touch input on a phone-sized page 390 pixels wide. All of these were played by test scripts in a hidden Chrome, not by a person. Not yet tried on a real headset or a real phone.

Measured on a laptop graphics card (RTX 2050), on a busy computer: 0.6 to 2.2 ms a frame on a screen of 1280 x 720 or 1920 x 1080, 3.5 to 5.0 ms for two eyes of 1680 x 1760 with the headset settings. A headset's chip is slower than that card, and its speed has not been measured.

Build: `npm i`, then `npx esbuild src/app.js --bundle --format=esm --minify --outfile=app.js`.

## Is it true?
The theatre is virtual and much simplified. Tholu bommalata is a real tradition of leather shadow puppets from Andhra Pradesh and Telangana; the name is made of Telugu words for leather, puppet and play. We read about it on [Sahapedia](https://www.sahapedia.org/tholu-bommalata-telugu-shadow-puppet-theatre) and [Wikipedia](https://en.wikipedia.org/wiki/Tholu_bommalata). The tale is our own and is not a traditional story, the puppets are our own drawings and do not show characters from the epics, and the music is an invention, not a recording or a copy of the music of these plays.

The lettering is Ravi Prakash and Hind Guntur, both under the SIL Open Font License (the licences are in `fonts/`).

Made by Rudraksh Mehta with Claude Code.
