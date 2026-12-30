/**
 * Admonitions repliables, avec la syntaxe des callouts d'Obsidian :
 *
 * ```md
 * :::tip- Titre      repliée par défaut
 * :::tip+ Titre      dépliée par défaut, repliable
 * :::tip Titre       admonition classique (inchangée)
 * ```
 *
 * Le suffixe marche aussi avec un titre entre crochets (`:::tip-[Titre]`) ou
 * sans titre (`:::tip-`), et pour tous les types d'admonition.
 *
 * Deux étapes, car `+` n'est pas un caractère valide dans un nom de directive
 * (le parseur ne reconnaîtrait pas `:::tip+`) :
 *
 * 1. `preprocessCollapsibleAdmonitions` (option `markdown.preprocessor`)
 *    réécrit la ligne d'ouverture en directive standard avec un attribut :
 *    `:::tip- Titre` → `:::tip[Titre]{collapsible="collapsed"}`. Les blocs de
 *    code délimités (``` ou ~~~) ne sont pas touchés.
 * 2. `remarkCollapsibleAdmonitions` (option `remarkPlugins`, exécutée après le
 *    plugin d'admonitions de Docusaurus qui ignore les attributs inconnus)
 *    transmet cet attribut au composant `Admonition` sous la prop
 *    `collapsible`, lue par `src/theme/Admonition/Layout`.
 */

const KEYWORDS = [
  "note",
  "tip",
  "info",
  "warning",
  "caution",
  "danger",
  "important",
  "success",
  "secondary",
];

export type CollapsibleMode = "collapsed" | "expanded";

const ATTRIBUTE = "collapsible";

const OPENING = new RegExp(
  `^(?<prefix>(?:> ?)*[ \\t]*)(?<colons>:{3,})(?<name>${KEYWORDS.join("|")})(?<mode>[+-])(?<rest>.*)$`,
);
const FENCE = /^(?:> ?)*[ \t]*(?<fence>`{3,}|~{3,})(?<info>.*)$/;
const LABEL_AND_ATTRIBUTES = /^(?<label>\[.*\])?(?:\{(?<attributes>.*)\})?\s*$/;

function rewriteOpening(rawLine: string): string {
  const cr = rawLine.endsWith("\r") ? "\r" : "";
  const line = cr ? rawLine.slice(0, -1) : rawLine;
  const match = OPENING.exec(line);
  if (!match?.groups) {
    return rawLine;
  }
  const { prefix, colons, name, mode, rest } = match.groups;
  const value: CollapsibleMode = mode === "-" ? "collapsed" : "expanded";

  let label = "";
  let attributes = "";
  if (/^\s+\S/.test(rest)) {
    // Titre « à l'ancienne » : `:::tip- Mon titre`
    label = `[${rest.trim()}]`;
  } else {
    const parts = LABEL_AND_ATTRIBUTES.exec(rest);
    if (!parts?.groups) {
      // `:::tip-truc` : pas une admonition repliable, on ne touche à rien.
      return rawLine;
    }
    label = parts.groups.label ?? "";
    attributes = parts.groups.attributes?.trim() ?? "";
  }

  const allAttributes = [attributes, `${ATTRIBUTE}="${value}"`]
    .filter(Boolean)
    .join(" ");
  return `${prefix}${colons}${name}${label}{${allAttributes}}${cr}`;
}

export function preprocessCollapsibleAdmonitions(content: string): string {
  const lines = content.split("\n");
  let openFence: string | undefined;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = FENCE.exec(line)?.groups;
    if (openFence) {
      if (
        fence &&
        fence.fence[0] === openFence[0] &&
        fence.fence.length >= openFence.length &&
        fence.info.trim() === ""
      ) {
        openFence = undefined;
      }
      continue;
    }
    if (fence) {
      openFence = fence.fence;
      continue;
    }
    lines[i] = rewriteOpening(line);
  }
  return lines.join("\n");
}

type MdastNode = {
  type: string;
  attributes?: Record<string, string | null | undefined> | null;
  data?: { hName?: string; hProperties?: Record<string, unknown> };
  children?: MdastNode[];
};

function visit(node: MdastNode): void {
  if (node.type === "containerDirective" && node.data?.hName === "admonition") {
    const value = node.attributes?.[ATTRIBUTE];
    if (value === "collapsed" || value === "expanded") {
      node.data.hProperties = { ...node.data.hProperties, collapsible: value };
    }
  }
  node.children?.forEach(visit);
}

export function remarkCollapsibleAdmonitions() {
  return (tree: MdastNode): void => visit(tree);
}
