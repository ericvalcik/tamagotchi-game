type Keyboard = {
  value: string;
  isDown: boolean;
  isUp: boolean;
  press?: () => void;
  release?: () => void;
  _downHandler?: (event: KeyboardEvent) => void;
  _upHandler?: (event: KeyboardEvent) => void;
  unsubscribe?: () => void;
};

export function keyboard(value: string) {
  const key: Keyboard = {
    value,
    isDown: false,
    isUp: true,
  };
  //The `downHandler`
  key._downHandler = (event) => {
    if (event.key === key.value) {
      if (key.isUp && key.press) {
        key.press();
      }
      key.isDown = true;
      key.isUp = false;
      event.preventDefault();
    }
  };

  //The `upHandler`
  key._upHandler = (event) => {
    if (event.key === key.value) {
      if (key.isDown && key.release) {
        key.release();
      }
      key.isDown = false;
      key.isUp = true;
      event.preventDefault();
    }
  };

  //Attach event listeners
  const downListener = key._downHandler.bind(key);
  const upListener = key._upHandler.bind(key);

  window.addEventListener("keydown", downListener, false);
  window.addEventListener("keyup", upListener, false);

  // Detach event listeners
  key.unsubscribe = () => {
    window.removeEventListener("keydown", downListener);
    window.removeEventListener("keyup", upListener);
  };

  return key;
}

export type Direction =
  | "u"
  | "ur"
  | "r"
  | "dr"
  | "d"
  | "dl"
  | "l"
  | "ul"
  | undefined;

export const getDirection = (
  left: boolean,
  right: boolean,
  up: boolean,
  down: boolean,
): Direction => {
  if (left && right && up && down) {
    return undefined;
  }
  // up
  if (up && !down && left === right) {
    return "u";
  }
  // up-right
  if (up && right && !left && !down) {
    return "ur";
  }
  // right
  if (right && !left && up === down) {
    return "r";
  }
  // down-right
  if (down && right && !up && !left) {
    return "dr";
  }
  // down
  if (down && !up && left === right) {
    return "d";
  }
  // down-left
  if (down && left && !right && !up) {
    return "dl";
  }
  // left
  if (left && !right && up === down) {
    return "l";
  }
  // up-left
  if (up && left && !right && !down) {
    return "ul";
  }
  return undefined;
};
