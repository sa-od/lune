export const WHATSAPP = "https://wa.me/918111811709";
export const INSTAGRAM = "https://www.instagram.com/lune_perfumes_/";
export const INSTAGRAM_DM = "https://ig.me/m/lune_perfumes_";

export const whatsappFor = (name: string) =>
  `${WHATSAPP}?text=${encodeURIComponent(`Hey! What's the price of ${name} by LUNE?`)}`;

export const scents = [
  {
    id: "jupitor",
    name: "Jupitor",
    smell: "Warm and strong, with spice and smoked wood.",
    top: ["Cardamom", "Pink pepper"],
    heart: ["Aromatic herbs", "Oakmoss"],
    base: ["Amber", "Cedarwood", "Smoked wood"],
  },
  {
    id: "pluto",
    name: "Pluto",
    smell: "Fresh and clean, like new soap, with something of its own.",
    top: ["Bergamot", "Sea salt", "Citrus"],
    heart: ["Lavender", "Green herbs", "Spice"],
    base: ["Cedarwood", "Aldehydes", "Musk"],
  },
] as const;

export const photos = [
  { file: "grass", label: "on moss" },
  { file: "stone", label: "beside a crystal" },
  { file: "flower", label: "with flowers" },
  { file: "sky", label: "against the sky" },
] as const;
