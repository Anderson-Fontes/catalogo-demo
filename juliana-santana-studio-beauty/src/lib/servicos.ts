export const WHATSAPP = "5512988966498";

export const categorias = [
  "Cílios",
  "Sobrancelhas",
  "Depilação",
  "Unhas",
  "Maquiagem",
  "Estética",
] as const;

export type Categoria = (typeof categorias)[number];

export type Servico = { categoria: Categoria; nome: string; preco: string };

// Preencha o preço quando souber, ex.: "R$ 50"
export const servicos: Servico[] = [
  { categoria: "Cílios", nome: "Extensão de cílios", preco: "" },
  { categoria: "Cílios", nome: "Cílios permanentes", preco: "" },
  { categoria: "Cílios", nome: "Lash lifting", preco: "" },
  { categoria: "Sobrancelhas", nome: "Design de sobrancelhas", preco: "" },
  { categoria: "Sobrancelhas", nome: "Modelagem de sobrancelhas", preco: "" },
  { categoria: "Sobrancelhas", nome: "Laminação de sobrancelhas", preco: "" },
  { categoria: "Depilação", nome: "Depilação corporal", preco: "" },
  { categoria: "Depilação", nome: "Depilação com linha", preco: "" },
  { categoria: "Unhas", nome: "Manicure", preco: "" },
  { categoria: "Unhas", nome: "Pedicure", preco: "" },
  { categoria: "Maquiagem", nome: "Maquiagem", preco: "" },
  { categoria: "Maquiagem", nome: "Maquiagem permanente", preco: "" },
  { categoria: "Estética", nome: "Limpeza de pele", preco: "" },
  {
    categoria: "Estética",
    nome: "Remoção de tatuagem e micropigmentação a laser",
    preco: "",
  },
];

export function mensagemAgendamento(nomes: string[]): string {
  return `Olá! Gostaria de agendar:\n- ${nomes.join("\n- ")}`;
}

export function linkWhatsapp(nomes: string[] = []): string {
  const base = `https://wa.me/${WHATSAPP}`;
  if (nomes.length === 0) return base;
  return `${base}?text=${encodeURIComponent(mensagemAgendamento(nomes))}`;
}
