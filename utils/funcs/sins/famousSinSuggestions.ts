export interface SinSuggestion {
  name: string;
  category: string;
  defaultHardToResolve?: boolean;
}

export const FAMOUS_SIN_SUGGESTIONS: readonly SinSuggestion[] = [
  { name: "Soberba", category: "Pecados Capitais", defaultHardToResolve: true },
  {
    name: "Avareza",
    category: "Pecados Capitais",
    defaultHardToResolve: false,
  },
  { name: "Luxúria", category: "Pecados Capitais", defaultHardToResolve: true },
  { name: "Ira", category: "Pecados Capitais", defaultHardToResolve: true },
  { name: "Gula", category: "Pecados Capitais", defaultHardToResolve: false },
  { name: "Inveja", category: "Pecados Capitais", defaultHardToResolve: false },
  {
    name: "Preguiça",
    category: "Pecados Capitais",
    defaultHardToResolve: true,
  },
  { name: "Mentira", category: "Caráter", defaultHardToResolve: false },
  { name: "Fofoca", category: "Relacionamentos", defaultHardToResolve: false },
  {
    name: "Maledicência",
    category: "Relacionamentos",
    defaultHardToResolve: false,
  },
  { name: "Orgulho", category: "Caráter", defaultHardToResolve: true },
  { name: "Egoísmo", category: "Relacionamentos", defaultHardToResolve: false },
  { name: "Impaciência", category: "Caráter", defaultHardToResolve: false },
  {
    name: "Falta de perdão",
    category: "Relacionamentos",
    defaultHardToResolve: true,
  },
  {
    name: "Desobediência",
    category: "Relacionamentos",
    defaultHardToResolve: false,
  },
  { name: "Desonestidade", category: "Caráter", defaultHardToResolve: false },
  {
    name: "Falta de caridade",
    category: "Relacionamentos",
    defaultHardToResolve: false,
  },
  {
    name: "Julgamento precipitado",
    category: "Relacionamentos",
    defaultHardToResolve: false,
  },
  { name: "Vaidade", category: "Caráter", defaultHardToResolve: false },
  { name: "Omissão", category: "Caráter", defaultHardToResolve: false },
  {
    name: "Blasfêmia",
    category: "Vida Espiritual",
    defaultHardToResolve: true,
  },
  {
    name: "Falta de oração",
    category: "Vida Espiritual",
    defaultHardToResolve: false,
  },
  {
    name: "Desrespeito",
    category: "Relacionamentos",
    defaultHardToResolve: false,
  },
  {
    name: "Ressentimento",
    category: "Relacionamentos",
    defaultHardToResolve: true,
  },
];
