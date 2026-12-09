import { randomString } from "../funcs/randomString";
import { Sin } from "./Sin";

export class ExameDeConsciencia {
  id: string;

  constructor(
    private dia: Date,
    private historicsId: string[],
  ) {
    this.id = randomString();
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
}
