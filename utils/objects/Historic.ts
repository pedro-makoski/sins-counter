import { randomString } from "../funcs/randomString";
import { Sin } from "./Sin";

export class Hisotric {
  id: string;

  constructor(
    private dateTime: Date,
    private exameDeConscienciaId: string,
    private sin: Sin[],
    private quantTimes: number,
  ) {
    this.id = randomString();
  }
}
