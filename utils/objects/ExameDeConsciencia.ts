import { randomString } from "../funcs/randomString";

export class ExameDeConsciencia {
  id: string;

  constructor(
    private dia: Date,
    private historicsId: string[],
    private motivationText = "",
    id?: string,
    private concluded = false,
    private expired = false,
    private xpEarned = 0,
  ) {
    this.id = id ?? randomString();
  }

  getId(): string {
    return this.id;
  }

  getDia(): Date {
    return this.dia;
  }

  setDia(dia: Date): void {
    this.dia = dia;
  }

  getHistoricsId(): string[] {
    return this.historicsId;
  }

  setHistoricsId(historicsId: string[]): void {
    this.historicsId = historicsId;
  }

  getMotivationText(): string {
    return this.motivationText;
  }

  setMotivationText(motivationText: string): void {
    this.motivationText = motivationText;
  }

  getConcluded(): boolean {
    return this.concluded;
  }

  setConcluded(concluded: boolean): void {
    this.concluded = concluded;
  }

  getXpEarned(): number {
    return this.xpEarned;
  }

  setXpEarned(xpEarned: number): void {
    this.xpEarned = xpEarned;
  }

  getExpired(): boolean {
    return this.expired;
  }

  setExpired(isExpired: boolean) {
    this.expired = isExpired;
  }
}
