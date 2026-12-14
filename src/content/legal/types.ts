export type LegalTable = { head: string[]; rows: string[][] };

export type LegalDoc = {
  /** The last part of the address: /legal/<slug>. */
  slug: string;
  title: string;
  lede: string;
  updated: string;
  /** `[label](href)` is the only markup honoured in the text. */
  sections: { title: string; body: (string | LegalTable)[] }[];
};
