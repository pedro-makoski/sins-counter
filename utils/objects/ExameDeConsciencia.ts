import { randomString } from "../funcs/randomString";

export class ExameDeConsciencia {
  id: string;

  constructor(
    private dia: Date,
    private historicsId: string[],
    private motivationText = "",
    id?: string,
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
}
