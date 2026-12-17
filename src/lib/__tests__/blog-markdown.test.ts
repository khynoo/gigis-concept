import { describe, expect, it, vi } from "vitest";

vi.mock("@payloadcms/richtext-lexical", () => ({
  convertMarkdownToLexical: vi.fn(),
  editorConfigFactory: { default: vi.fn() },
}));

import { cleanAiMarkdown, getRawMarkdown, plainExcerpt } from "../blog-markdown";

const single = (text: string) => ({
  root: { type: "root", children: [{ type: "paragraph", children: [{ type: "text", text }] }] },
});

describe("getRawMarkdown", () => {
  it("returns markdown stored as one plain paragraph", () => {
    const md = "### Heading\n\nSome **bold** text.";
    expect(getRawMarkdown(single(md))).toBe(md);
  });

  it("ignores plain text without markdown", () => {
    expect(getRawMarkdown(single("Just a normal sentence."))).toBeNull();
  });

  it("ignores properly formatted rich text with several blocks", () => {
    const content = {
      root: {
        type: "root",
        children: [
          { type: "heading", children: [{ type: "text", text: "Hi" }] },
          { type: "paragraph", children: [{ type: "text", text: "**not raw**" }] },
        ],
      },
    };
    expect(getRawMarkdown(content)).toBeNull();
  });

  it("handles missing content", () => {
    expect(getRawMarkdown(null)).toBeNull();
    expect(getRawMarkdown({})).toBeNull();
  });
});

describe("cleanAiMarkdown", () => {
  it("drops a leading 'Title:' line", () => {
    expect(cleanAiMarkdown("Title: My Post\nBody text", "My Post")).toBe("Body text");
  });

  it("drops a first heading that repeats the post title", () => {
    expect(cleanAiMarkdown("### My Post\n\nBody", "My Post")).toBe("Body");
    expect(cleanAiMarkdown("**My Post!**\nBody", "My Post")).toBe("Body");
  });

  it("keeps a first heading that is different from the title", () => {
    expect(cleanAiMarkdown("## Intro\nBody", "My Post")).toBe("## Intro\nBody");
  });
});

describe("plainExcerpt", () => {
  it("strips markdown symbols and the repeated title", () => {
    expect(
      plainExcerpt("### My Post\nIn the **vibrant** world of Dallas", "My Post"),
    ).toBe("In the vibrant world of Dallas");
  });

  it("leaves a clean excerpt unchanged", () => {
    expect(plainExcerpt("A short summary.", "My Post")).toBe("A short summary.");
  });
});
