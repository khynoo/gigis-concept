import type { Payload } from "payload";
import {
  convertMarkdownToLexical,
  editorConfigFactory,
} from "@payloadcms/richtext-lexical";

/**
 * The daily AI blog generator used to save its markdown as ONE plain-text
 * paragraph, so posts showed raw "###" and "**" on the site. These helpers
 * detect that case and turn the markdown into real rich text.
 */

type LexicalNode = { type?: string; text?: string; children?: LexicalNode[] };

const MARKDOWN_HINT = /(^|\n)\s*(#{1,6}\s|[-*]\s|\d+\.\s)|\*\*[^*]+\*\*/;

/**
 * If the post content is a single paragraph containing a single text node that
 * looks like markdown, return that markdown. Otherwise return null (the post
 * was written properly in the editor and should render as-is).
 */
export function getRawMarkdown(content: unknown): string | null {
  const root = (content as { root?: LexicalNode } | null)?.root;
  const blocks = root?.children;
  if (!blocks || blocks.length !== 1) return null;

  const [paragraph] = blocks;
  if (paragraph.type !== "paragraph" || paragraph.children?.length !== 1) return null;

  const [textNode] = paragraph.children;
  if (textNode.type !== "text" || typeof textNode.text !== "string") return null;

  // Plain prose whose paragraph breaks were flattened counts too: converting
  // it splits it back into paragraphs.
  const text = restoreLineBreaks(textNode.text);
  return MARKDOWN_HINT.test(text) || text !== textNode.text ? text : null;
}

/**
 * The stored posts lost their line breaks: each "\n" became a space, so a
 * blank line shows up as 2 spaces and an indented sub-item as 4+. Runs of 2+
 * spaces never occur in normal prose, so turn them back into line breaks
 * (keeping an indent for nested list items).
 */
export function restoreLineBreaks(text: string): string {
  if (text.includes("\n")) return text;
  // List items stay on consecutive lines (so the list isn't split); anything
  // else gets a blank line, which markdown needs to start a new paragraph.
  return text.replace(/ {2,}/g, (run: string, offset: number) => {
    const startsListItem = /^([-*]|\d+\.) /.test(text.slice(offset + run.length));
    if (!startsListItem) return "\n\n";
    return run.length >= 4 ? "\n   " : "\n";
  });
}

/** Remove the AI's "Title: ..." line or a heading that repeats the post title. */
export function cleanAiMarkdown(markdown: string, title?: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").trim().split("\n");
  const normalize = (s: string) =>
    s
      .replace(/^title:\s*/i, "")
      .replace(/^#{1,6}\s*/, "")
      .replace(/\*\*/g, "")
      .replace(/[^a-z0-9]+/gi, " ")
      .trim()
      .toLowerCase();

  const first = lines[0] ?? "";
  const isTitleLine = /^title:/i.test(first.trim());
  const repeatsTitle = title !== undefined && normalize(first) === normalize(title);

  // Never drop the only line: that would leave the post empty.
  if ((isTitleLine || repeatsTitle) && lines.length > 1) lines.shift();
  return lines.join("\n").trim();
}

/** Turn an excerpt that may contain markdown into clean preview text. */
export function plainExcerpt(excerpt: string, title?: string): string {
  return cleanAiMarkdown(excerpt, title)
    .replace(/^\s*#{1,6}\s+/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Convert markdown into the rich-text format Payload stores and renders. */
export async function markdownToRichText(payload: Payload, markdown: string) {
  const editorConfig = await editorConfigFactory.default({ config: payload.config });
  return convertMarkdownToLexical({ editorConfig, markdown });
}
