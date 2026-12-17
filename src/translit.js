const LATIN_DIGRAPHS = [
  ["yo'", "йў"], ["yo‘", "йў"], ["yo’", "йў"], ["yoʻ", "йў"],
  ["o'", "ў"], ["o‘", "ў"], ["o’", "ў"], ["oʻ", "ў"],
  ["g'", "ғ"], ["g‘", "ғ"], ["g’", "ғ"], ["gʻ", "ғ"],
  ["sh", "ш"],
  ["ch", "ч"],
  ["yo", "ё"],
  ["yu", "ю"],
  ["ya", "я"],
];

const LATIN_SINGLE = {
  a: "а", b: "б", d: "д", e: "е", f: "ф", g: "г", h: "ҳ",
  i: "и", j: "ж", k: "к", l: "л", m: "м", n: "н", o: "о",
  p: "п", q: "қ", r: "р", s: "с", t: "т", u: "у", v: "в",
  x: "х", y: "й", z: "з", "'": "ъ", "‘": "ъ", "’": "ъ", "ʻ": "ъ",
};

const CYRILLIC_SINGLE = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo",
  ж: "j", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m",
  н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u",
  ф: "f", х: "x", ц: "ts", ч: "ch", ш: "sh", щ: "sh",
  ъ: "'", ы: "i", ь: "", э: "e", ю: "yu", я: "ya",
  ў: "o'", қ: "q", ғ: "g'", ҳ: "h",
};

function isUpper(ch) {
  return ch === ch.toUpperCase() && ch !== ch.toLowerCase();
}

function isLower(ch) {
  return ch === ch.toLowerCase() && ch !== ch.toUpperCase();
}

function applyCase(source, target) {
  if (source.length > 1 && [...source].every(isUpper)) return target.toUpperCase();
  if (isUpper(source[0])) return target[0].toUpperCase() + target.slice(1);
  return target;
}

export function latinToCyrillic(text) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    let matched = false;
    const rest = text.slice(i, i + 3).toLowerCase();
    for (const [from, to] of LATIN_DIGRAPHS) {
      if (rest.startsWith(from)) {
        out += applyCase(text.slice(i, i + from.length), to);
        i += from.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    const ch = text[i];
    const lower = ch.toLowerCase();
    if (LATIN_SINGLE[lower]) {
      out += applyCase(ch, LATIN_SINGLE[lower]);
    } else {
      out += ch;
    }
    i += 1;
  }
  return out;
}

export function cyrillicToLatin(text) {
  let out = "";
  let word = "";
  let wordAllCaps = null;

  const flush = () => {
    if (!word) return;
    out += wordAllCaps ? word.toUpperCase() : word;
    word = "";
    wordAllCaps = null;
  };

  for (const ch of text) {
    const lower = ch.toLowerCase();
    const mapped = CYRILLIC_SINGLE[lower];
    if (mapped === undefined) {
      flush();
      out += ch;
      continue;
    }
    if (isUpper(ch)) {
      if (wordAllCaps === null) wordAllCaps = true;
    } else if (isLower(ch)) {
      wordAllCaps = false;
    }
    word += isUpper(ch) && mapped ? mapped[0].toUpperCase() + mapped.slice(1) : mapped;
  }
  flush();
  return out;
}

export function convert(text, direction) {
  if (direction === "cyrillic") return latinToCyrillic(text);
  if (direction === "latin") return cyrillicToLatin(text);
  throw new Error(`Unknown direction: ${direction}`);
}
