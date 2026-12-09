export class Me {
  constructor(
    private nome: string,
    private xp = 0,
  ) {}

  getNome(): string {
    return this.nome;
  }

  setNome(nome: string): void {
    this.nome = nome;
  }

  getXp(): number {
    return this.xp;
  }

  setXp(xp: number): void {
    this.xp = xp;
  }
}
