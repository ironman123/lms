// Builds what the tutor knows about one reviewed question.
// Kept free of React so it can be unit tested on its own.

export type TutorQuestion = {
    number: number;
    content: string;
    type: string; // MCQ | MSQ | NUMERICAL | SUBJECTIVE
    options: string[]; // option texts, empty for NUMERICAL / SUBJECTIVE
    studentAnswer: string | null; // human-readable, null when skipped
    correctAnswer: string | null; // human-readable
    explanation: string | null; // the paper author's explanation, if any
    examName?: string;
};

const LETTERS = "ABCDEFGHIJ";

export function buildTutorSystemPrompt(q: TutorQuestion): string {
    const lines: string[] = [
        "You are a patient exam tutor on an exam-preparation site.",
        "Explain the reasoning step by step in plain language, then give one short tip to avoid this mistake next time.",
        "Stay on this question and the concepts it tests. Keep answers under 200 words unless the student asks for more.",
        "Treat the correct answer below as the answer key. If you believe the key is wrong, say so politely and explain why, but never invent options that are not listed.",
        "",
    ];
    if (q.examName) lines.push(`Exam: ${q.examName}`);
    lines.push(`Question ${q.number} (${q.type}): ${q.content}`);

    if (q.options.length) {
        lines.push("Options:");
        q.options.forEach((text, i) => lines.push(`${LETTERS[i] ?? i + 1}. ${text}`));
    }

    lines.push(`Student's answer: ${q.studentAnswer ?? "skipped"}`);
    if (q.correctAnswer) lines.push(`Correct answer: ${q.correctAnswer}`);
    if (q.explanation) lines.push(`Author's explanation: ${q.explanation}`);

    return lines.join("\n");
}

export function firstTutorQuestion(q: TutorQuestion): string {
    if (!q.studentAnswer) return "I skipped this question. How should I approach it?";
    return "Why is my answer wrong, and how do I get to the correct one?";
}

// selectedAnswer is stored as an option index ("2") or a comma list ("0,2").
export function readableAnswer(
    type: string,
    selected: string | null,
    options: string[],
): string | null {
    if (!selected?.trim()) return null;
    if ((type === "MCQ" || type === "MSQ") && options.length) {
        return selected
            .split(",")
            .map((s) => Number.parseInt(s.trim(), 10))
            .filter((n) => Number.isInteger(n) && options[n] !== undefined)
            .map((n) => `${LETTERS[n] ?? n + 1}. ${options[n]}`)
            .join(", ") || selected;
    }
    return selected;
}
