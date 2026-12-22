// Every caption. [step shown at the top, title, text for a screen, text for a headset (if different)]
export const STEPS = ['Lamp', 'Shadow', 'Tale', 'Front'];
export const TEXT = {
  lamp: [0, 'Wake the lamp', 'You are behind the cloth of a shadow theatre. Bring the small flame to the hanging lamp.', 'You are behind the cloth of a shadow theatre. You hold a small flame. Touch it to the hanging lamp.'],
  lit: [0, '', 'Tholu bommalata is the leather shadow puppet theatre of Andhra Pradesh and Telangana. The audience sits on the other side.'],
  far: [1, 'Near the lamp', 'Take the dancer to the lamp. Watch her shadow grow, and go soft.', 'Take the dancer by her stick. Bring her close to the lamp and watch her shadow grow.'],
  near: [1, 'On the cloth', 'Now press her to the cloth. Small, sharp, and full of colour: the light comes through the painted skin.'],
  arm: [1, 'The second stick', 'Her arm has its own stick. Take her hand and make her dance.', 'Her arm has its own stick. Take it in your other hand and make her dance.'],
  tale: [2, 'The small deer', 'A tale of our own, made for this lamp. A small deer comes to drink at dusk.'],
  big: [2, 'Grow', 'A tiger. The deer cannot fight, but her shadow can grow. Bring her to the lamp until she is bigger than he is.'],
  bigwin: [2, '', 'The tiger has never seen a deer that size.'],
  moon: [2, 'Carry the moon', 'It is dark. The moon is only a hole in blue leather. Move the lamp, and the moon walks the other way. Open the lotuses.', 'It is dark. The moon is only a hole in blue leather. Take the lamp and move it: the moon walks the other way. Open the lotuses.'],
  moonwin: [2, '', 'Three lotuses, and the deer has found her way.'],
  home: [2, 'Be small', 'The gap in the thorns is low. Press her to the cloth to make her small, then take her through to her mother.'],
  thorns: [2, '', 'Too big, the thorns catch her. Closer to the cloth.'],
  homewin: [2, 'Home', 'Too big for a tiger, small enough for home.'],
  walk: [3, 'The other side', 'You have only seen the back. Walk round, and see what they saw.'],
  replay: [3, '', 'This is your own performance, as the audience saw it.'],
  end: [3, 'Tholu', 'Tholu means leather. The shadows were yours.'],
};
export const LABEL = { walk: 'Walk round to the front', again: 'Play again', skip: 'Do it for me' };
