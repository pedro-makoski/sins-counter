import { hydrateExame } from "@/utils/funcs/exames/hydrateExame";
import { hydrateSin } from "@/utils/funcs/sins/hydrateSin";
import { Me } from "@/utils/objects/Me";
import type { Data } from "@/utils/objects/SaveObject";
import { hasExactKeys } from "./hasExactKeys";
import { isValidExameItem } from "./isValidExameItem";
import { isValidMeData } from "./isValidMeData";
import { isValidSinItem } from "./isValidSinItem";

export type ParseSaveObjectResult =
  { ok: true; data: Data } | { ok: false; error: string };

const SAVE_OBJECT_KEYS = ["sins", "examesDeConsciencia", "me"] as const;

export function parseSaveObjectJson(rawContent: string): ParseSaveObjectResult {
  let parsed: unknown;

  try {
    parsed = JSON.parse(rawContent);
  } catch {
    return {
      ok: false,
      error: "O arquivo selecionado não contém um JSON válido.",
    };
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return {
      ok: false,
      error: "O arquivo JSON precisa conter um objeto de dados válido.",
    };
  }

  const record = parsed as Record<string, unknown>;

  if (!hasExactKeys(record, SAVE_OBJECT_KEYS)) {
    return {
      ok: false,
      error:
        "Estrutura inválida: o JSON deve conter exatamente os campos sins, examesDeConsciencia e me.",
    };
  }

  if (!Array.isArray(record.sins) || !record.sins.every(isValidSinItem)) {
    return {
      ok: false,
      error: "O campo sins possui itens em formato inválido.",
    };
  }

  if (
    !Array.isArray(record.examesDeConsciencia) ||
    !record.examesDeConsciencia.every(isValidExameItem)
  ) {
    return {
      ok: false,
      error: "O campo examesDeConsciencia possui itens em formato inválido.",
    };
  }

  if (!isValidMeData(record.me)) {
    return {
      ok: false,
      error:
        "O campo me precisa conter sinsIdFixed (lista de textos) e nome (texto não vazio).",
    };
  }

  return {
    ok: true,
    data: {
      sins: record.sins.map(hydrateSin),
      examesDeConsciencia: record.examesDeConsciencia.map(hydrateExame),
      me: new Me(record.me.sinsIdFixed, record.me.nome),
    },
  };
}
