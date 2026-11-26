import { describe, expect, it } from "vitest";

import { articles, getArticle } from "~/data/editorial";
import { getGuide, guides } from "~/data/guides";

describe("editorial sample data", () => {
  it("provides unique article and guide slugs", () => {
    expect(articles.length).toBeGreaterThanOrEqual(4);
    expect(new Set(articles.map((item) => item.slug)).size).toBe(articles.length);
    expect(new Set(guides.map((item) => item.slug)).size).toBe(guides.length);
    expect(articles.every((item) => item.body.length > 0)).toBe(true);
    expect(guides.every((item) => item.steps.length > 0)).toBe(true);
  });

  it("resolves articles and guides by slug", () => {
    expect(getArticle(articles[0].slug)?.title).toBe(articles[0].title);
    expect(getGuide(guides[0].slug)?.title).toBe(guides[0].title);
    expect(getArticle("missing")).toBeUndefined();
    expect(getGuide("missing")).toBeUndefined();
  });
});
