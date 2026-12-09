export function playCongratsSound(): void {
  if (typeof window === "undefined") {
    return;
  }

  const audio = new Audio("/congrats.mp3");
  audio.volume = 0.85;
  void audio.play().catch(() => undefined);
}
