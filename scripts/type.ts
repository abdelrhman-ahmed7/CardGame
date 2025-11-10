export interface ICard {
  element: HTMLElement;
  flip(): void;
  unflip(): void;
  isFlipped(): boolean;
  getImageSrc(): string;
}

export interface ISoundManager {
  playClick(): void;
  playMatch(): void;
  playMismatch(): void;
  playBackground(): void;
}
