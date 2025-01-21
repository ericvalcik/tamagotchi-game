import { Assets, AnimatedSprite } from "pixi.js";
import { app } from "./app";
import { Direction, getDirection, keyboard } from "./keyboard";
import { loadAnimation } from "./lib";

export async function loadAdor() {
  // Load the bunny texture
  const sheet = await Assets.load("/assets/ador.json");

  // object to store the animated sprites
  const ador: Record<Direction, AnimatedSprite> = {
    idle: loadAnimation(app, sheet, "idle"),
    u: loadAnimation(app, sheet, "run-up"),
    ur: loadAnimation(app, sheet, "run-up-right"),
    r: loadAnimation(app, sheet, "run-right"),
    dr: loadAnimation(app, sheet, "run-down-right"),
    d: loadAnimation(app, sheet, "run-down"),
    dl: loadAnimation(app, sheet, "run-down-right", true),
    l: loadAnimation(app, sheet, "run-right", true),
    ul: loadAnimation(app, sheet, "run-up-right", true),
  };

  ador["idle"].visible = true;
  let lastDirection: Direction = "idle";

  // setup keyboard listeners
  const { getRunning } = setupKeyboard();

  // Listen for animate update
  app.ticker.add(() => {
    const direction = getRunning();
    if (direction !== lastDirection) {
      ador[lastDirection].visible = false;
      ador[direction].visible = true;
      lastDirection = direction;
    }
  });
}

const getMapElement = (): HTMLElement => {
  const mapElement = document.getElementById("root-container");
  if (!mapElement) {
    throw Error("Couldn't find the map element");
  }
  return mapElement;
};

type SetupKeyboardReturn = {
  getRunning: () => Direction;
};

const setupKeyboard = (): SetupKeyboardReturn => {
  const left = keyboard("a");
  const right = keyboard("d");
  const up = keyboard("w");
  const down = keyboard("s");

  const mapEl = getMapElement();

  // Listen for animate update
  app.ticker.add((time) => {
    const toMove = 7 * time.deltaTime;
    const diagonalToMove = toMove / Math.sqrt(2);
    const direction = getDirection(
      left.isDown,
      right.isDown,
      up.isDown,
      down.isDown,
    );

    switch (direction) {
      case "u":
        mapEl.scrollTop -= toMove;
        break;
      case "ur":
        mapEl.scrollTop -= diagonalToMove;
        mapEl.scrollLeft += diagonalToMove;
        break;
      case "r":
        mapEl.scrollLeft += toMove;
        break;
      case "dr":
        mapEl.scrollTop += diagonalToMove;
        mapEl.scrollLeft += diagonalToMove;
        break;
      case "d":
        mapEl.scrollTop += toMove;
        break;
      case "dl":
        mapEl.scrollTop += diagonalToMove;
        mapEl.scrollLeft -= diagonalToMove;
        break;
      case "l":
        mapEl.scrollLeft -= toMove;
        break;
      case "ul":
        mapEl.scrollTop -= diagonalToMove;
        mapEl.scrollLeft -= diagonalToMove;
        break;
      default:
        break;
    }
  });

  return {
    getRunning: () =>
      getDirection(left.isDown, right.isDown, up.isDown, down.isDown),
  };
};
