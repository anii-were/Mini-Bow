import { describe, expect, it } from "vitest";
import { slugify } from "@/lib/utils";

describe("slugify", () => {
  it("lowercases, trims and hyphenates", () => {
    expect(slugify("  Hello World!  ")).toBe("hello-world");
    expect(slugify("Mini Bow Shop")).toBe("mini-bow-shop");
    expect(slugify("PIN: 560001")).toBe("pin-560001");
  });
  it("collapses runs of non-alphanumerics and strips edge dashes", () => {
    expect(slugify("A!! B?? C")).toBe("a-b-c");
    expect(slugify("---hello---")).toBe("hello");
  });
});
