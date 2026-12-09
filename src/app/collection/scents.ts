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
    photos: [
      { file: "golden", label: "at golden hour on cedar" },
      { file: "amber", label: "with its spices, amber and moss" },
      { file: "smoke", label: "with a ribbon of smoke" },
    ],
  },
  {
    id: "pluto",
    name: "Pluto",
    smell: "Fresh and clean, like a sea breeze, with something of its own.",
    top: ["Bergamot", "Sea salt", "Citrus"],
    heart: ["Lavender", "Green herbs", "Spice"],
    base: ["Cedarwood", "Aldehydes", "Musk"],
    photos: [
      { file: "shore", label: "on the shore" },
      { file: "citrus", label: "with citrus, lavender and sea salt" },
      { file: "splash", label: "in clear water" },
    ],
  },
] as const;
