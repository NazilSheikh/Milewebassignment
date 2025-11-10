export default class SoundManager {
  constructor() {
    this.sounds = {};
    this.isEnabled = false;
    this.init();
  }

  init() {
    this.loadSound("hover", "https://assets.codepen.io/7558/click-reverb-001.mp3", 0.15);
    this.loadSound("click", "https://assets.codepen.io/7558/shutter-fx-001.mp3", 0.3);
    this.loadSound("textChange", "https://assets.codepen.io/7558/whoosh-fx-001.mp3", 0.3);
  }

  loadSound(name, url, volume = 0.3) {
    const audio = new Audio(url);
    audio.preload = "auto";
    audio.volume = volume;
    this.sounds[name] = audio;
  }

  enableAudio() {
    this.isEnabled = true;
  }

  play(name, delay = 0) {
    if (!this.isEnabled || !this.sounds[name]) return;
    const sound = this.sounds[name];
    setTimeout(() => {
      sound.currentTime = 0;
      sound.play().catch(() => {});
    }, delay);
  }
}
