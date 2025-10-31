"use client";

import { useMemo, useState } from "react";

const PHQ9_QUESTIONS = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself — or that you are a failure",
  "Trouble concentrating on things, such as reading or TV",
  "Moving or speaking slowly or being fidgety/restless",
  "Thoughts that you would be better off dead or of hurting yourself",
];

const OPTIONS = [
  { label: "Not at all", value: 0 },
  { label: "Several days", value: 1 },
  { label: "More than half the days", value: 2 },
  { label: "Nearly every day", value: 3 },
];

export default function AssessmentsPage() {
  const [answers, setAnswers] = useState<number[]>(Array(PHQ9_QUESTIONS.length).fill(-1));
  const completed = useMemo(() => answers.every((a) => a >= 0), [answers]);
  const score = useMemo(() => answers.reduce((s, a) => (a >= 0 ? s + a : s), 0), [answers]);
  const severity = useMemo(() => mapPhq9Severity(score), [score]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">PHQ‑9 Depression Questionnaire</h2>
        <p className="text-sm text-black/60 dark:text-white/60">Over the last two weeks, how often have you been bothered by any of the following problems?</p>
      </div>

      <div className="space-y-4">
        {PHQ9_QUESTIONS.map((q, idx) => (
          <div key={idx} className="border rounded-lg p-4">
            <div className="font-medium mb-3">{idx + 1}. {q}</div>
            <div className="grid sm:grid-cols-4 gap-2">
              {OPTIONS.map((opt) => (
                <label key={opt.value} className={"flex items-center gap-2 border rounded-md px-3 py-2 text-sm cursor-pointer " + (answers[idx] === opt.value ? "bg-black/[.05] dark:bg-white/[.08]" : "") }>
                  <input
                    type="radio"
                    name={`q${idx}`}
                    value={opt.value}
                    checked={answers[idx] === opt.value}
                    onChange={() => setAnswers((a) => a.map((v, i) => (i === idx ? opt.value : v)))}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border rounded-lg p-4 flex items-center justify-between">
        <div className="text-sm">
          <div>Score: <span className="font-medium">{completed ? score : "–"}</span></div>
          <div>Severity: <span className="font-medium">{completed ? severity : "–"}</span></div>
        </div>
        <div className="flex gap-2">
          <button
            className="border rounded-md px-4 py-2 text-sm hover:bg-black/[.05] dark:hover:bg-white/[.08]"
            onClick={() => setAnswers(Array(PHQ9_QUESTIONS.length).fill(-1))}
          >
            Reset
          </button>
          <a
            href={completed ? `/booking?reason=${encodeURIComponent("PHQ9:" + severity)}` : undefined}
            className={`rounded-md px-4 py-2 text-sm text-white ${completed ? "bg-black dark:bg-white dark:text-black" : "bg-black/30 pointer-events-none"}`}
          >
            {completed ? "Book Counselor" : "Complete to Book"}
          </a>
        </div>
      </div>
      <p className="text-[12px] text-black/50 dark:text-white/50">This tool does not provide a diagnosis. If you have urgent concerns, please seek immediate help.</p>
    </div>
  );
}

function mapPhq9Severity(score: number): string {
  if (score <= 4) return "None";
  if (score <= 9) return "Mild";
  if (score <= 14) return "Moderate";
  if (score <= 19) return "Moderately severe";
  return "Severe";
}




