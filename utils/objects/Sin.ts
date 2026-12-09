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
}
