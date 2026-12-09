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
}
