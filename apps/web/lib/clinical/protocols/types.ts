import type { LocalizedText } from "@/lib/clinical/reasoning/knowledge";
import type { BodyRegionId } from "@/lib/types";

/*
 * Condition-based rehabilitation protocols (decision support).
 *
 * A protocol is a reference template for a provisional clinical hypothesis:
 * criteria-based phases (not fixed weeks), library exercises for each phase,
 * other interventions, criteria for progressing, outcome measures and the
 * guidelines it draws on. It never replaces examination, clinical judgement
 * or the treating clinician's choice of exercises and dose, and nothing here
 * is prescribed automatically: exercises still reach a patient only through
 * the home-program builder.
 */

export const PROTOCOLS_VERSION = "physio-protocols-5";

export interface ProtocolPhase {
  id: string;
  name: LocalizedText;
  /** Typical, not fixed, duration; progression is by criteria. */
  typical: LocalizedText;
  goals: LocalizedText[];
  /** Exercise library ids, easiest first. */
  exercises: string[];
  /** Education, manual therapy, activity advice, load management… */
  other: LocalizedText[];
  /** Criteria to move to the next phase (empty for the last phase). */
  progressWhen: LocalizedText[];
  /**
   * Post-operative protocols only: the usual window in weeks since surgery.
   * Used to suggest a phase; criteria and the surgeon's protocol still decide.
   */
  weeks?: { from: number; to: number | null };
}

export interface OutcomeMeasure {
  name: string;
  detail: LocalizedText;
}

/**
 * A guideline or study a protocol draws on. Journal articles carry the PMID
 * (and DOI) checked against PubMed; guidelines outside PubMed (NICE, WHO)
 * carry the publisher's URL. Identifiers are never invented: an entry
 * without a verified identifier is not added.
 */
export interface ProtocolReference {
  citation: string;
  pmid?: string;
  doi?: string;
  url?: string;
}

export interface Protocol {
  id: string;
  region: BodyRegionId;
  /** Knowledge-base hypothesis ids this protocol serves (none for post-op). */
  hypotheses: string[];
  /**
   * Set for rehabilitation after surgery. These protocols are chosen from the
   * operation, not from a ranked hypothesis, and always defer to the
   * surgeon's protocol and restrictions.
   */
  postOp?: { procedure: LocalizedText };
  title: LocalizedText;
  summary: LocalizedText;
  principles: LocalizedText[];
  phases: ProtocolPhase[];
  outcomes: OutcomeMeasure[];
  /** Findings that call for re-assessment or referral during rehab. */
  watchFor: LocalizedText[];
  references: ProtocolReference[];
}

export const L = (en: string, fa: string): LocalizedText => ({ en, fa });

/** A reference with its verified identifiers. */
export const R = (citation: string, ids: Omit<ProtocolReference, "citation">): ProtocolReference => ({ citation, ...ids });

export const pubmedUrl = (pmid: string) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
export const doiUrl = (doi: string) => `https://doi.org/${doi}`;
