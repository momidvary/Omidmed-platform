import { describe, expect, it } from "vitest";
import { detectSafetySignals } from "@/lib/clinical/safety";

/*
 * Regression cases from the clinical-content review: everyday phrasings that
 * the free-text detector used to miss, and negations that used to leak onto
 * a separately asserted finding.
 */

const ids = (text: string) => detectSafetySignals(text).map((signal) => signal.id);

describe("detectSafetySignals: everyday phrasings", () => {
  it.each([
    ["قفسه سینه‌ام درد می‌کند", "cardiorespiratory"],
    ["سینه‌ام درد می‌کند", "cardiorespiratory"],
    ["سینه‌ام موقع راه رفتن درد می‌گیرد", "cardiorespiratory"],
    ["نفس تنگی دارم", "cardiorespiratory"],
    ["از دیروز نفسم بند میاد", "cardiorespiratory"],
    ["I am short of breath on the stairs", "cardiorespiratory"],
    ["I feel breathless", "cardiorespiratory"],
    ["تب دارم", "infection"],
    ["Has a fever since yesterday", "infection"],
    ["I can't control my bladder", "cauda-equina"],
    ["lost bladder control this morning", "cauda-equina"],
    ["I have numbness between my legs", "cauda-equina"],
    ["swollen calf after surgery", "dvt-pe"],
    ["the calf is swollen and hot", "dvt-pe"],
    ["ساق پایم ورم کرده و گرم است", "dvt-pe"],
    ["my legs are getting weaker", "progressive-neurology"],
    ["پاهام ضعیف‌تر شده", "progressive-neurology"],
    ["dizziness and double vision when turning the head", "neurovascular"],
    ["سرگیجه و دوبینی دارم", "neurovascular"],
    ["slurred speech since this morning", "neurovascular"],
    ["worst headache of my life", "neurovascular"],
  ] as const)("detects %s", (text, id) => {
    expect(ids(text)).toContain(id);
  });
});

describe("detectSafetySignals: a negation does not reach an asserted finding", () => {
  it.each([
    ["Patient denies leg pain, reports chest pain on exertion", "cardiorespiratory"],
    ["No fever, has chest pain", "cardiorespiratory"],
    ["درد قفسه سینه دارد و تب ندارد", "cardiorespiratory"],
    ["بیمار کمردرد ندارد، درد قفسه سینه دارد", "cardiorespiratory"],
  ] as const)("keeps %s", (text, id) => {
    expect(ids(text)).toContain(id);
  });

  it.each([
    "No fever.",
    "I do not have a fever.",
    "تب ندارم",
    "No double vision or slurred speech.",
    "دوبینی ندارد.",
    "No calf swelling.",
    "She has no chest pain.",
    "درد مرتبط با ورزش در تبریز",
  ])("still respects a local negation or unrelated word: %s", (text) => {
    expect(detectSafetySignals(text)).toEqual([]);
  });

  it("does not drop the other negated item after an asserted one", () => {
    // Over-warning is acceptable here; missing the asserted one is not.
    expect(ids("درد قفسه سینه دارد و تب ندارد")).not.toContain("infection");
  });
});
