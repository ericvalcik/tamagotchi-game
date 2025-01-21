import { AnimatedSprite, Application } from "pixi.js";

export const loadAnimation = (
  app: Application,
  sheet: any,
  anim: string,
  invert: boolean = false,
): AnimatedSprite => {
  const ador = new AnimatedSprite(sheet.animations[anim]);
  ador.texture.source.scaleMode = "nearest";
  ador.animationSpeed = 0.12;
  ador.scale.set(4);
  ador.anchor.set(0.5);
  ador.position.set(app.screen.width / 2, app.screen.height / 2);
  if (invert) {
    ador.anchor.x = 0.5;
    ador.scale.x *= -1;
  }

  ador.visible = false;
  ador.play();
  app.stage.addChild(ador);

  return ador;
};
