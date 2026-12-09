import { ExameDeConsciencia } from "./ExameDeConsciencia";
import { Me } from "./Me";
import { Sin } from "./Sin";

export interface Data {
  sins: Sin[];
  examesDeConsciencia: ExameDeConsciencia[];
  me: Me;
}

export class SaveObject {
  private readonly KEY: string = "sins-counter-data";

  private data!: Data;

  constructor() {
    this.load();
  }

  save() {
    localStorage.setItem(this.KEY, JSON.stringify(this.data));
  }

  load() {
    const data = localStorage.getItem(this.KEY);

    if (data) {
      this.data = JSON.parse(data);
      return;
    }

    this.data = {
      sins: [],
      examesDeConsciencia: [],
      me: new Me([], "Usuario Não Identificado"),
    };
  }

  getKey(): string {
    return this.KEY;
  }

  getData(): Data {
    return this.data;
  }

  setData(data: Data): void {
    this.data = data;
  }

  getSins(): Sin[] {
    return this.data.sins;
  }

  setSins(sins: Sin[]): void {
    this.data.sins = sins;
  }

  getExamesDeConsciencia(): ExameDeConsciencia[] {
    return this.data.examesDeConsciencia;
  }

  setExamesDeConsciencia(examesDeConsciencia: ExameDeConsciencia[]): void {
    this.data.examesDeConsciencia = examesDeConsciencia;
  }

  getMe(): Me {
    return this.data.me;
  }

  setMe(me: Me): void {
    this.data.me = me;
  }
}
