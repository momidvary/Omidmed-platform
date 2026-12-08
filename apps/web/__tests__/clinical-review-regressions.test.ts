import { describe, expect, it } from "vitest";
import { protocolById } from "@/lib/clinical/protocols";
import { quickSafetyItems } from "@/lib/clinical/quickVisit";
import { emptyFindings } from "@/lib/clinical/reasoning/findings";
import { medicalReviewForCase, rankHypotheses } from "@/lib/clinical/reasoning/rank";
import { nextTest } from "@/lib/clinical/quickVisit";
import { caseTextSafetySignals, hasCaseSafetyClearance } from "@/lib/clinical/safety";
import type { CaseSafetyScreen } from "@/lib/types";

const clearScreen: CaseSafetyScreen = {
  screenedAt: "2026-12-01T10:00:00Z",
  selectedFlagIds: [],
  riskFactorIds: [],
  disposition: "clear",
};

describe("case clearance also reads the presenting complaint", () => {
  it("a clear screen does not outweigh a warning sign in the complaint", () => {
    const patientCase = { mainComplaint: "قفسه سینه‌ام هنگام تمرین درد می‌کند", safetyScreen: clearScreen };
    expect(caseTextSafetySignals(patientCase).map((s) => s.id)).toContain("cardiorespiratory");
    expect(hasCaseSafetyClearance(patientCase)).toBe(false);
  });

  it("an ordinary complaint with a clear screen is cleared", () => {
    expect(hasCaseSafetyClearance({ mainComplaint: "Knee pain on stairs", safetyScreen: clearScreen })).toBe(true);
  });

  it("history and medications are not read: they hold risk factors and resolved events", () => {
    const patientCase = {
      mainComplaint: "Low back pain",
      medicalHistory: "Immunosuppressed after transplant",
      safetyScreen: clearScreen,
    };
    expect(hasCaseSafetyClearance(patientCase)).toBe(true);
  });

  it("without a clear screen there is no clearance, whatever the text", () => {
    expect(hasCaseSafetyClearance({ mainComplaint: "Knee pain" })).toBe(false);
  });
});

describe("unsafe tests are not suggested for a suspected stress fracture", () => {
  it("does not suggest a hop test while a femoral neck stress fracture is supported", () => {
    const findings = emptyFindings();
    findings.intake.answers = { h_runner_load: "yes" };
    const result = rankHypotheses("hip", findings, 25)!;
    expect(result.medicalReview.map((h) => h.id)).toContain("h_stress_fracture");
    expect(result.nextTests.map((t) => t.test.id)).not.toContain("h_hop_pain");
    for (let i = 0; i < 6; i += 1) {
      const test = nextTest("hip", findings, 25, new Set(), true);
      if (!test) break;
      expect(test.id).not.toBe("h_hop_pain");
      findings.exam.tests[test.id] = "negative";
    }
  });
});

describe("Achilles rupture", () => {
  it("a negative Thompson test does not cancel a typical rupture history", () => {
    const findings = emptyFindings();
    findings.intake.answers = { a_calf_pop: "yes" };
    findings.exam.tests = { a_thompson: "negative" };
    expect(rankHypotheses("ankle-foot", findings, 40)!.medicalReview.map((h) => h.id)).toContain(
      "a_achilles_rupture"
    );
  });
});

describe("medical review from saved findings", () => {
  it("returns supported serious hypotheses for the case's own region only", () => {
    const findings = emptyFindings();
    findings.intake.answers = { n_clumsy_gait: "yes", n_bilateral: "yes" };
    expect(medicalReviewForCase("neck", { region: "neck", findings }, 60).map((h) => h.id)).toEqual([
      "n_myelopathy",
    ]);
    expect(medicalReviewForCase("knee", { region: "neck", findings }, 60)).toEqual([]);
    expect(medicalReviewForCase("neck", null, 60)).toEqual([]);
  });
});

describe("rotator cuff repair protocol", () => {
  it("has no resisted cuff exercise before the strengthening phase", () => {
    const protocol = protocolById("rc_repair")!;
    const early = protocol.phases.filter((phase) => phase.id !== "strength");
    for (const phase of early) expect(phase.exercises).not.toContain("ex_ext_rotation");
    expect(protocol.phases.find((phase) => phase.id === "strength")!.exercises).toContain("ex_ext_rotation");
  });
});

describe("quick visit safety items", () => {
  it("shows upper motor neuron signs for low back and hip presentations", () => {
    for (const region of ["low-back", "hip", "neck"] as const) {
      expect(quickSafetyItems(region).warnings.map((flag) => flag.id)).toContain("rf_umn");
    }
  });
});
