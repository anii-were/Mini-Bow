import { describe, expect, it } from "vitest";
import {
  buildPassportMessage,
  newRewards,
  nextReward,
  rewardsFor,
  whatsappLink,
} from "@/lib/rewards";

describe("rewardsFor", () => {
  it("unlocks milestones up to the current stamp count", () => {
    expect(rewardsFor(4)).toHaveLength(0);
    expect(rewardsFor(5)).toHaveLength(1);
    expect(rewardsFor(20)).toHaveLength(4);
  });
});

describe("newRewards", () => {
  it("only returns milestones crossed between previous and next stamps", () => {
    expect(newRewards(4, 5).map((r) => r.label)).toEqual(["Free Sticker Pack"]);
    expect(newRewards(9, 10).map((r) => r.label)).toEqual(["Free Mystery Envelope"]);
    expect(newRewards(14, 15).map((r) => r.label)).toEqual(["₹199 Mystery Scoop"]);
    expect(newRewards(19, 20).map((r) => r.label)).toEqual(["Exclusive Limited Edition Gift"]);
    expect(newRewards(10, 14)).toHaveLength(0);
  });
});

describe("nextReward", () => {
  it("returns the next upcoming milestone or null at the cap", () => {
    expect(nextReward(6)?.at).toBe(10);
    expect(nextReward(0)?.at).toBe(5);
    expect(nextReward(20)).toBeNull();
  });
});

describe("buildPassportMessage", () => {
  it("includes order number, stamps and customer id", () => {
    const msg = buildPassportMessage({
      orderNumber: "MB-1234",
      customerId: "abc123",
      stamps: 6,
      passportSize: 20,
      newlyUnlocked: [],
    });
    expect(msg).toContain("MB-1234");
    expect(msg).toContain("6/20");
    expect(msg).toContain("abc123");
  });
  it("lists newly unlocked rewards when present", () => {
    const msg = buildPassportMessage({
      orderNumber: "MB-1",
      customerId: "x",
      stamps: 10,
      passportSize: 20,
      newlyUnlocked: ["Free Mystery Envelope"],
    });
    expect(msg).toContain("Free Mystery Envelope");
  });
});

describe("whatsappLink", () => {
  it("strips non-digits and URL-encodes the text", () => {
    expect(whatsappLink("+91 82828 23495", "hi there")).toBe(
      "https://wa.me/918282823495?text=hi%20there"
    );
  });
});
