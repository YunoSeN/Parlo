import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CADENCE_PHRASES,
  computeAlignmentScore,
  deriveStampSpec,
  generateDemoImprint,
  getCadencePhrasesForLanguage,
} from "../experiments/cadenceFolio/cadenceData.ts";

describe("Cadence Folio Data & Prosody Engine", () => {
  const EXPECTED_LANGS = ["es", "fr", "ja", "de", "it", "zh", "ko", "pt"];

  it("provides 16 curated phrases (2 per language across all 8 Parlo languages)", () => {
    assert.equal(CADENCE_PHRASES.length, 16);
    for (const code of EXPECTED_LANGS) {
      const list = getCadencePhrasesForLanguage(code);
      assert.equal(list.length, 2, `Expected 2 phrases for ${code}`);
      for (const phrase of list) {
        assert.ok(phrase.id.length > 0);
        assert.ok(phrase.folioNumber.length > 0);
        assert.ok(phrase.fullText.length > 0);
        assert.ok(phrase.englishTranslation.length > 0);
        assert.ok(phrase.cadenceEssay.length > 20);
        assert.ok(phrase.syllables.length >= 4);
        for (const syl of phrase.syllables) {
          assert.ok(syl.text.length > 0);
          assert.ok(syl.gloss.length > 0);
          assert.ok(syl.pitch >= 0 && syl.pitch <= 1);
          assert.ok(syl.stress >= 0 && syl.stress <= 1);
          assert.ok(syl.durationMs > 0);
        }
      }
    }
  });

  it("falls back safely when requesting an unknown language code", () => {
    const fallback = getCadencePhrasesForLanguage("xx");
    assert.ok(fallback.length > 0);
    assert.equal(fallback[0].languageCode, "es");
  });

  it("computes 100% alignment for exact native pitch & stress match and lower score for monotone", () => {
    const phrase = getCadencePhrasesForLanguage("ja")[0];
    const nativePitches = phrase.syllables.map((s) => s.pitch);
    const nativeStresses = phrase.syllables.map((s) => s.stress);

    const perfect = computeAlignmentScore(phrase, nativePitches, nativeStresses);
    assert.equal(perfect.alignmentScore, 100);
    assert.equal(perfect.pitchMeanDiff, 0);
    assert.equal(perfect.dynamicRangeRatio, 1);

    const flatPitches = phrase.syllables.map(() => 0.45);
    const flatStresses = phrase.syllables.map(() => 0.3);
    const monotone = computeAlignmentScore(phrase, flatPitches, flatStresses);
    assert.ok(monotone.alignmentScore < 85);
    assert.ok(monotone.pitchMeanDiff > 0);
    assert.ok(monotone.dynamicRangeRatio < 0.25);
  });

  it("generates bounded rehearsal demo imprints that vary across attempts", () => {
    const phrase = getCadencePhrasesForLanguage("zh")[0];
    const first = generateDemoImprint(phrase, 0);
    const second = generateDemoImprint(phrase, 1);

    assert.equal(first.source, "rehearsal");
    assert.equal(first.learnerPitches.length, phrase.syllables.length);
    assert.ok(first.alignmentScore >= 0 && first.alignmentScore <= 100);
    assert.ok(second.alignmentScore >= 0 && second.alignmentScore <= 100);
    assert.notDeepEqual(first.learnerPitches, second.learnerPitches);
  });

  it("derives an evenly spaced radial StampSpec matching phrase structural markers", () => {
    const phrase = getCadencePhrasesForLanguage("fr")[1];
    const baseline = deriveStampSpec(phrase, null);

    assert.equal(baseline.spokes.length, phrase.syllables.length);
    assert.equal(baseline.spokes[0].angleDeg, -90);
    assert.equal(baseline.alignmentScore, 100);

    const demo = generateDemoImprint(phrase, 2);
    const stamped = deriveStampSpec(phrase, demo);
    assert.equal(stamped.alignmentScore, demo.alignmentScore);
    assert.equal(
      stamped.pauseCount,
      phrase.syllables.filter((s) => s.pauseAfter).length
    );
    assert.equal(
      stamped.liaisonCount,
      phrase.syllables.filter((s) => s.liaisonNext).length
    );
  });
});
