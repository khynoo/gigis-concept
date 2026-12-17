import { describe, expect, it, vi } from "vitest";

vi.mock("@payloadcms/richtext-lexical", () => ({
  convertMarkdownToLexical: vi.fn(),
  editorConfigFactory: { default: vi.fn() },
}));

import { cleanAiMarkdown, getRawMarkdown, plainExcerpt, restoreLineBreaks } from "../blog-markdown";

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

describe("restoreLineBreaks (posts stored with line breaks turned into spaces)", () => {
  const flattened =
    "Title: My Post  ### The Basics  Intro text here:  1. **First**: one.    - **Sub item**: detail.  2. **Second**: two.";

  it("turns runs of 2+ spaces back into paragraphs and list lines, indenting nested items", () => {
    expect(restoreLineBreaks(flattened)).toBe(
      "Title: My Post\n\n### The Basics\n\nIntro text here:\n1. **First**: one.\n   - **Sub item**: detail.\n2. **Second**: two.",
    );
  });

  it("leaves single spaces (like '$800 - $1,500') alone", () => {
    expect(restoreLineBreaks("Costs $800 - $1,500 total.")).toBe("Costs $800 - $1,500 total.");
  });

  it("leaves text that already has line breaks unchanged", () => {
    expect(restoreLineBreaks("a  b\nc")).toBe("a  b\nc");
  });

  it("is applied by getRawMarkdown, so the title line can be dropped without emptying the post", () => {
    const md = getRawMarkdown(single(flattened));
    expect(md).toContain("\n\n### The Basics");
    expect(cleanAiMarkdown(md!, "My Post")).toMatch(/^### The Basics/);
  });
});

describe("cleanAiMarkdown safety", () => {
  it("never removes the only line", () => {
    expect(cleanAiMarkdown("Title: Everything on one line **bold**", "Other")).toBe(
      "Title: Everything on one line **bold**",
    );
  });
});

describe("getRawMarkdown with plain prose", () => {
  it("returns flattened plain paragraphs so they get split back up", () => {
    expect(getRawMarkdown(single("First paragraph.  Second paragraph."))).toBe(
      "First paragraph.\n\nSecond paragraph.",
    );
  });
});
