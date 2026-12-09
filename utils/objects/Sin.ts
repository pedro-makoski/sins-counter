import { randomString } from "../funcs/randomString";
import { Hisotric } from "./Historic";
import { SaveObject } from "./SaveObject";

export class Sin {
  id: string;

  constructor(
    private name: string,
    private isHardToResolve: boolean,
    private othersSins: Sin[],
    private historic: Hisotric[],
  ) {
    this.id = randomString();
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  setName(name: string): void {
    this.name = name;
  }

  getIsHardToResolve(): boolean {
    return this.isHardToResolve;
  }

  setIsHardToResolve(isHardToResolve: boolean): void {
    this.isHardToResolve = isHardToResolve;
  }

  getOthersSins(): Sin[] {
    return this.othersSins;
  }

  setOthersSins(othersSins: Sin[]): void {
    this.othersSins = othersSins;
  }

  getHistoric(): Hisotric[] {
    return this.historic;
  }

  setHistoric(historic: Hisotric[]): void {
    this.historic = historic;
  }
}
