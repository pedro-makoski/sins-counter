import { Sin } from "./Sin";

interface Data {
  sins: Sin[];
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
    };
  }
}
