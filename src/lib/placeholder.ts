/**
 * Placeholder convention: a string that starts with `TODO:` or `TODO[note]:`
 * still has to be written by the team. See src/content/site.ts.
 */
const PATTERN = /^TODO(?:\[([^\]]*)\])?:\s*/;

export interface ParsedText {
  isTodo: boolean;
  /** Text to show on the site, without the prefix. */
  text: string;
  /** The note for the team, if there is one. */
  note: string;
}

export function parse(value: string): ParsedText {
  const match = PATTERN.exec(value);
  if (!match) return { isTodo: false, text: value, note: '' };
  return { isTodo: true, text: value.slice(match[0].length), note: match[1] ?? '' };
}

/** The visible text only. Use for attributes, meta tags and anything that is not a text node. */
export function plain(value: string): string {
  return parse(value).text;
}

export function isTodo(value: string): boolean {
  return PATTERN.test(value);
}
