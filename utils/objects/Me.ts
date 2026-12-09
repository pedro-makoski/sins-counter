export class Me {
  constructor(
    private sinsIdFixed: string[],
    private nome: string,
  ) {}

  getSinsIdFixed(): string[] {
    return this.sinsIdFixed;
  }

  setSinsIdFixed(sinsIdFixed: string[]): void {
    this.sinsIdFixed = sinsIdFixed;
  }

  getNome(): string {
    return this.nome;
  }

  setNome(nome: string): void {
    this.nome = nome;
  }
}
