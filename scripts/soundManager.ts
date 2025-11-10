import { ISoundManager } from "../scripts/type";

export class SoundManager implements ISoundManager {
  private bgMusic: HTMLAudioElement;
  private clickSound: HTMLAudioElement;
  private matchSound: HTMLAudioElement;
  private mismatchSound: HTMLAudioElement;

  constructor() {
    this.bgMusic = new Audio("assets/audio/fulltrack.mp3");
    this.bgMusic.loop = true;
    this.bgMusic.volume = 0.8;

    this.clickSound = new Audio("assets/audio/flip.mp3");
    this.matchSound = new Audio("assets/audio/good.mp3");
    this.mismatchSound = new Audio("assets/audio/fail.mp3");

    document.addEventListener("click", () => {
      if (this.bgMusic.paused) this.bgMusic.play();
    }, { once: true });
  }

  playClick() { this.clickSound.play(); }
  playMatch() { this.matchSound.play(); }
  playMismatch() { this.mismatchSound.play(); }
  playBackground() { this.bgMusic.play(); }
}
