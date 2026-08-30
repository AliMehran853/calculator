import { Howl } from "howler";

const keySound = new Howl({
  src: ["/sounds/mouse_click.mp3"],
  volume: 0.22,
  preload: true,
  html5: false,
});

let soundEnabled = true;

export function playKeySound(type = "number") {
  if (!soundEnabled) {
    return;
  }

  let volume = 0.22;
  let rate = 1;

  switch (type) {
    case "number":
      volume = 0.2;
      rate = 0.98 + Math.random() * 0.06;
      break;

    case "function":
      volume = 0.18;
      rate = 0.95 + Math.random() * 0.05;
      break;

    case "operator":
      volume = 0.22;
      rate = 0.92 + Math.random() * 0.06;
      break;

    case "clear":
      volume = 0.17;
      rate = 0.9 + Math.random() * 0.05;
      break;

    case "equals":
      volume = 0.26;
      rate = 1.03;
      break;

    default:
      volume = 0.2;
  }

  keySound.volume(volume);
  keySound.rate(rate);
  keySound.stop();
  keySound.play();
}

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
}

export function toggleSound() {
  soundEnabled = !soundEnabled;
  return soundEnabled;
}

export function isSoundEnabled() {
  return soundEnabled;
}
