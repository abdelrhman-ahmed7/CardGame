import { ICard } from "../scripts/type";
import { SoundManager } from "../scripts/soundManager";

export class Card implements ICard {
  element: HTMLElement;
  private inner: HTMLElement;
  private imgSrc: string;

  constructor(src: string, private sound: SoundManager, onClick: (card: Card) => void) {
    this.imgSrc = src;

    this.element = document.createElement("div");
    this.element.className = "card";

    this.inner = document.createElement("div");
    this.inner.className = "card-inner";

    const front = document.createElement("div");
    front.className = "card-front";

    const img = document.createElement("img");
    img.src = src;
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.borderRadius = "5px";
    front.appendChild(img);

    const back = document.createElement("div");
    back.className = "card-back";

    this.inner.appendChild(front);
    this.inner.appendChild(back);
    this.element.appendChild(this.inner);

    // Attach flip event
    this.element.addEventListener("click", () => {
      if (!this.isFlipped()) {
        this.flip();
        this.sound.playClick();
        onClick(this);
      }
    });
  }

  flip() { this.element.classList.add("flipped"); }
  unflip() { this.element.classList.remove("flipped"); }
  isFlipped(): boolean { return this.element.classList.contains("flipped"); }
  getImageSrc(): string { return this.imgSrc; }
}
