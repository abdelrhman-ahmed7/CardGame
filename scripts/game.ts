import { Card } from "../scripts/card";
import { SoundManager } from "../scripts/soundManager";

export class Game {
  private board: HTMLElement;
  private progressBar: HTMLElement;
  private sound: SoundManager;
  private firstCard: Card | null = null;
  private secondCard: Card | null = null;
  private lockBoard = false;
  private matchCount = 0;

  private availableImages: string[] = Array.from(
    { length: 10 },
    (_, i) => `assets/images/${i}.jpg`
  );

  constructor(boardSelector: string, progressBarSelector: string) {
    this.board = document.querySelector(boardSelector)!;
    this.progressBar = document.getElementById(progressBarSelector)!;
    this.sound = new SoundManager();
    this.init();
  }

  private init() {
    let cards = [...this.availableImages, ...this.availableImages];
    cards = cards.sort(() => Math.random() - 0.5);

    cards.forEach(src => {
      const card = new Card(src, this.sound, (c) => this.handleCardClick(c));
      this.board.appendChild(card.element);
    });
  }

  private handleCardClick(card: Card) {
    if (this.lockBoard) return;

    if (!this.firstCard) {
      this.firstCard = card;
    } else {
      this.secondCard = card;
      this.lockBoard = true;
      this.checkMatch();
    }
  }

  private checkMatch() {
    setTimeout(() => {
      if (this.firstCard!.getImageSrc() === this.secondCard!.getImageSrc()) {
        this.sound.playMatch();
        this.matchCount++;
        this.progressBar.style.width = `${this.matchCount * 10}%`;

        if (this.matchCount === 10) {
          setTimeout(() => alert("🎉 Congratulations! You won!"), 500);
        }
      } else {
        this.sound.playMismatch();
        this.firstCard!.unflip();
        this.secondCard!.unflip();
      }

      this.firstCard = null;
      this.secondCard = null;
      this.lockBoard = false;
    }, 1000);
  }
}
