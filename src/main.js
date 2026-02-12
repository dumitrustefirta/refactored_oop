import { ShapeGame } from './classes/ShapeGame.js';

(async () => {
  const game = new ShapeGame(400, 600);
  await game.init();
})();
