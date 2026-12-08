"use client";

import { useEffect, useState } from "react";
import { isMockMode } from "@/lib/config";
import { POST_OP_QUESTION } from "@/lib/clinical/reasoning/findings";
import { medicalReviewForCase, type RankedHypothesis } from "@/lib/clinical/reasoning/rank";
import { localized } from "@/lib/clinical/reasoning/strings";
import { useText } from "@/lib/i18n/text";
import { useLocale } from "@/lib/store/LocaleContext";
import { fetchCaseFindings } from "@/lib/supabase/db";
import type { PatientCase } from "@/lib/types";

const text = {
  en: {
    title: "Medical review before treatment",
    body: "The saved examination findings support a hypothesis that needs medical assessment. Arrange and document it before planning treatment:",
  },
  fa: {
    title: "ارزیابی پزشکی پیش از درمان",
    body: "یافته‌های ثبت‌شده معاینه از فرضیه‌ای پشتیبانی می‌کنند که نیاز به ارزیابی پزشکی دارد. پیش از برنامه‌ریزی درمان، ارجاع را انجام و ثبت کنید:",
  },
};

/**
 * Serious hypotheses from the case's saved findings, shown wherever treatment
 * is planned so the warning in the case analysis is not lost on the way.
 */
export function MedicalReviewNote({ patientCase }: { patientCase: PatientCase | null | undefined }) {
  const t = useText(text);
  const { locale } = useLocale();
  const caseId = patientCase?.id ?? "";
  const [state, setState] = useState<{ caseId: string; items: RankedHypothesis[] }>({ caseId: "", items: [] });

  useEffect(() => {
    if (isMockMode || !patientCase?.id) return;
    let cancelled = false;
    const region = patientCase.region;
    const age = typeof patientCase.age === "number" ? patientCase.age : null;
    fetchCaseFindings(patientCase.id).then((saved) => {
      if (cancelled) return;
      const postOp = saved?.findings.intake.answers[POST_OP_QUESTION] === "yes";
      setState({
        caseId: patientCase.id,
        items: postOp ? [] : medicalReviewForCase(region, saved ?? null, age),
      });
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caseId, patientCase?.region]);

  const items = state.caseId === caseId ? state.items : [];
  if (items.length === 0) return null;
  return (
    <div
      role="alert"
      className="rounded-2xl border border-[var(--color-danger)]/30 bg-[var(--color-danger-soft)] px-5 py-3 text-sm"
    >
      <p className="font-semibold text-[var(--color-danger)]">{t.title}</p>
      <p className="mt-1 text-[var(--color-ink)]">
        {t.body} <strong>{items.map((h) => localized(h.label, locale)).join("، ")}</strong>
      </p>
    </div>
  );
}
