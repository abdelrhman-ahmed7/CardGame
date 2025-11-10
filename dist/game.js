import { Card } from "./card.js";
import { SoundManager } from "./soundManager.js";
export class Game {
    constructor(boardSelector, progressBarSelector) {
        this.firstCard = null;
        this.secondCard = null;
        this.lockBoard = false;
        this.matchCount = 0;
        this.availableImages = Array.from({ length: 10 }, (_, i) => `assets/images/${i}.jpg`);
        this.board = document.querySelector(boardSelector);
        this.progressBar = document.getElementById(progressBarSelector);
        this.sound = new SoundManager();
        this.init();
    }
    init() {
        let cards = [...this.availableImages, ...this.availableImages];
        cards = cards.sort(() => Math.random() - 0.5);
        cards.forEach(src => {
            const card = new Card(src, this.sound, (c) => this.handleCardClick(c));
            this.board.appendChild(card.element);
        });
    }
    handleCardClick(card) {
        if (this.lockBoard)
            return;
        if (!this.firstCard) {
            this.firstCard = card;
        }
        else {
            this.secondCard = card;
            this.lockBoard = true;
            this.checkMatch();
        }
    }
    checkMatch() {
        setTimeout(() => {
            if (this.firstCard.getImageSrc() === this.secondCard.getImageSrc()) {
                this.sound.playMatch();
                this.matchCount++;
                this.progressBar.style.width = `${this.matchCount * 10}%`;
                if (this.matchCount === 10) {
                    setTimeout(() => alert("🎉 Congratulations! You won!"), 500);
                }
            }
            else {
                this.sound.playMismatch();
                this.firstCard.unflip();
                this.secondCard.unflip();
            }
            this.firstCard = null;
            this.secondCard = null;
            this.lockBoard = false;
        }, 1000);
    }
}
