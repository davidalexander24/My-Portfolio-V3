// Checks that every number and date in the site's text has a line that supports it.
//
//   npm run check:facts -- <pairs.json> [app folder]
//
// pairs.json lives outside this repository, next to the sources it quotes:
//   {
//     "sourceRoot": "folder the source paths start from",
//     "ignoredLines": { "file": ["pattern of lines that don't count as support"] },
//     "pairs": [
//       { "site": "text on the site", "source": "file", "quote": "supporting text", "note": "..." },
//       { "site": "text on the site", "notAClaim": "why it needs no support" }
//     ]
//   }
// "source" and "quote" can be lists of the same length. "note" is only needed
// when a number in the site text is not written the same way in the quote.
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const [pairsPath, appFolder = "app"] = process.argv.slice(2);
if (!pairsPath) {
  console.error("Usage: npm run check:facts -- <pairs.json> [app folder]");
  process.exit(2);
}

// An animated background and a text effect: code, no text of their own.
const SKIPPED_FILES = new Set(["Grainient.js", "DecryptedText.js", "useLazyVideo.js"]);
const TEXT_ATTRIBUTES = new Set(["alt", "aria-label", "label", "placeholder", "text", "title"]);
const NOT_TEXT_PROPERTIES = new Set(["className", "photo", "Retry-After", "weight"]);

const WORDS = {
  two: 2, second: 2, twice: 2, three: 3, third: 3, four: 4, five: 5, six: 6,
  seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
};
const MONTHS = "Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?";
// Digits that belong to a name, such as k6 or p95, are not counted. "Present" at
// the end of a period is a date too.
const NUMBER = new RegExp(
  `(?<![A-Za-z\\d])\\d+(?:[.,]\\d+)*|(?<!per )\\b(?:first|most|only|${Object.keys(WORDS).join("|")})\\b|\\b(?:${MONTHS})(?= \\d)|(?<=[-–] ?)present\\b`,
  "gi"
);
const LINKS = /https?:\/\/\S+|\S+@\S+|\b[\w-]+(?:\.[\w-]+)+(?:\/[\w./-]*)?(?<=[a-z/])/gi;

const squash = (text) => text.replace(/\s+/g, " ").trim();
const read = (file) => fs.readFileSync(file, "utf8");

function numbersIn(text) {
  // Same length, so the positions still fit the original text.
  const plain = text.replace(LINKS, (link) => " ".repeat(link.length));
  return [...plain.matchAll(NUMBER)].map((match) => {
    const word = match[0].toLowerCase();
    const value = /^\d/.test(word) ? word.replace(/,(?=\d{3})/g, "") : String(WORDS[word] ?? word.slice(0, 3));
    return { start: match.index, end: match.index + match[0].length, shown: match[0], value };
  });
}

function filesIn(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) return filesIn(full);
    return /\.(js|jsx|ts|tsx|mjs)$/.test(entry.name) && !SKIPPED_FILES.has(entry.name) ? [full] : [];
  });
}

// All text in a source file that a visitor or the assistant can read.
function textsIn(file) {
  const kind = /\.tsx?$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.JSX;
  const source = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true, kind);
  const texts = [];
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return;
    if (ts.isJsxAttribute(node) && !TEXT_ATTRIBUTES.has(node.name.getText())) return;
    if (ts.isPropertyAssignment(node)) {
      if (!NOT_TEXT_PROPERTIES.has(node.name.text)) visit(node.initializer);
      return;
    }
    if (ts.isJsxText(node) || ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) {
      const text = squash(node.text);
      const line = source.getLineAndCharacterOfPosition(node.getStart()).line + 1;
      if (text) texts.push({ text, where: `${path.basename(file)}:${line}` });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return texts;
}

const { sourceRoot, ignoredLines = {}, pairs } = JSON.parse(read(pairsPath));
const problems = [];

const sources = new Map();
function sourceText(file) {
  if (!sources.has(file)) {
    const ignored = (ignoredLines[file] ?? []).map((pattern) => new RegExp(pattern));
    const lines = read(path.resolve(sourceRoot, file)).split(/\r?\n/);
    sources.set(file, squash(lines.filter((line) => !ignored.some((pattern) => pattern.test(line))).join("\n")));
  }
  return sources.get(file);
}

const texts = filesIn(appFolder).flatMap(textsIn);
const covered = new Map(texts.map((entry) => [entry, []]));

for (const pair of pairs) {
  const site = squash(pair.site);
  let found = false;
  for (const entry of texts) {
    for (let at = entry.text.indexOf(site); at !== -1; at = entry.text.indexOf(site, at + 1)) {
      covered.get(entry).push([at, at + site.length]);
      found = true;
    }
  }
  if (!found) problems.push(`Not on the site any more: "${site}"`);
  if (pair.notAClaim) continue;

  const files = [pair.source].flat();
  const quotes = [pair.quote].flat().map(squash);
  quotes.forEach((quote, i) => {
    if (!quote || !sourceText(files[i]).includes(quote)) problems.push(`No such line in ${files[i]}: "${quote}"`);
  });
  const supported = new Set(numbersIn(quotes.join(" | ")).map((number) => number.value));
  const missing = numbersIn(site).filter((number) => !supported.has(number.value));
  if (missing.length && !pair.note) {
    problems.push(`The source doesn't say ${missing.map((number) => number.shown).join(", ")}: "${site}"`);
  }
}

let count = 0;
for (const entry of texts) {
  const { text, where } = entry;
  for (const { start, end, shown } of numbersIn(text)) {
    count++;
    if (covered.get(entry).some(([from, to]) => from <= start && end <= to)) continue;
    const context = text.slice(Math.max(0, start - 45), end + 45);
    problems.push(`No support for ${shown} in ${where}: "...${context}..."`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problems, ${count} numbers and dates checked.`);
  process.exit(1);
}
console.log(`All ${count} numbers and dates on the site are supported by ${pairs.length} pairs.`);
