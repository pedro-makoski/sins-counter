import { hydrateExame } from "../funcs/exames/hydrateExame";
import { hydrateSin } from "../funcs/sins/hydrateSin";
import { ExameDeConsciencia } from "./ExameDeConsciencia";
import { Me } from "./Me";
import { Sin } from "./Sin";

export interface Data {
  sins: Sin[];
  examesDeConsciencia: ExameDeConsciencia[];
  me: Me;
}

interface StoredMe {
  sinsIdFixed?: string[];
  nome?: string;
  xp?: number;
}

interface StoredData {
  sins?: Sin[];
  examesDeConsciencia?: ExameDeConsciencia[];
  me?: StoredMe;
}

export const DEFAULT_USER_NAME = "Usuario Não Identificado";

export class SaveObject {
  private readonly KEY: string = "sins-counter-data";

  private data!: Data;

  constructor(shouldLoad = true) {
    if (shouldLoad) {
      this.load();
      return;
    }

    this.data = this.createDefaultData();
  }

  save() {
    if (typeof window === "undefined") {
      return;
    }

    localStorage.setItem(this.KEY, JSON.stringify(this.data));
  }

  load() {
    if (typeof window === "undefined") {
      this.data = this.createDefaultData();
      return;
    }

    const rawData = localStorage.getItem(this.KEY);

    if (rawData) {
      const parsed: StoredData = JSON.parse(rawData);
      this.data = {
        sins: Array.isArray(parsed.sins) ? parsed.sins.map(hydrateSin) : [],
        examesDeConsciencia: Array.isArray(parsed.examesDeConsciencia)
          ? parsed.examesDeConsciencia.map(hydrateExame)
          : [],
        me: new Me(
          parsed.me?.nome ?? DEFAULT_USER_NAME,
          typeof parsed.me?.xp === "number" && Number.isFinite(parsed.me.xp)
            ? Math.max(0, parsed.me.xp)
            : 0,
        ),
      };
      return;
    }

    this.data = this.createDefaultData();
  }

  private createDefaultData(): Data {
    return {
      sins: [],
      examesDeConsciencia: [],
      me: new Me(DEFAULT_USER_NAME, 0),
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
