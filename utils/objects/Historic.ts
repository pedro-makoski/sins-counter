import { randomString } from "../funcs/randomString";
import { Sin } from "./Sin";

export class Hisotric {
  id: string;

  constructor(
    private dateTime: Date,
    private exameDeConscienciaId: string,
    private sin: Sin[],
    private quantTimes: number,
    private description: string,
    id?: string,
  ) {
    this.id = id ?? randomString();
  }

  getId(): string {
    return this.id;
  }

  getDateTime(): Date {
    return this.dateTime;
  }

  setDateTime(dateTime: Date): void {
    this.dateTime = dateTime;
  }

  getExameDeConscienciaId(): string {
    return this.exameDeConscienciaId;
  }

  setExameDeConscienciaId(exameDeConscienciaId: string): void {
    this.exameDeConscienciaId = exameDeConscienciaId;
  }

  getSin(): Sin[] {
    return this.sin;
  }

  setSin(sin: Sin[]): void {
    this.sin = sin;
  }

  getQuantTimes(): number {
    return this.quantTimes;
  }

  setQuantTimes(quantTimes: number): void {
    this.quantTimes = quantTimes;
  }

  getDescription(): string {
    return this.description;
  }

  setDescription(value: string) {
    this.description = value;
  }
}
