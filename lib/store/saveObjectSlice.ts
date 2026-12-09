import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { syncSaveObjectRewards } from "@/utils/funcs/rewards/syncSaveObjectRewards";
import { SaveObject } from "@/utils/objects/SaveObject";

export type SaveObjectUpdater = (actual: SaveObject) => void;

export interface SaveObjectState {
  saveObject: SaveObject;
  loaded: boolean;
}

const initialState: SaveObjectState = {
  saveObject: new SaveObject(false),
  loaded: false,
};

const saveObjectSlice = createSlice({
  name: "saveObject",
  initialState,
  reducers: {
    loadInitial() {
      const saveObject = new SaveObject();
      const previousXp = saveObject.getMe().getXp();
      const hadUnconcludedPastExames = saveObject
        .getExamesDeConsciencia()
        .some((exame) => !exame.getConcluded());

      syncSaveObjectRewards(saveObject);

      if (
        saveObject.getMe().getXp() !== previousXp ||
        (hadUnconcludedPastExames &&
          saveObject
            .getExamesDeConsciencia()
            .some((exame) => exame.getConcluded()))
      ) {
        saveObject.save();
      }

      return {
        saveObject,
        loaded: true,
      };
    },
    setData(_state, action: PayloadAction<SaveObjectUpdater>) {
      const actual = new SaveObject();
      action.payload(actual);
      actual.save();

      return {
        saveObject: actual,
        loaded: true,
      };
    },
  },
});

export const { loadInitial, setData } = saveObjectSlice.actions;

export const saveObjectReducer = saveObjectSlice.reducer;
