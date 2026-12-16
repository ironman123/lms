"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Sparkles } from "lucide-react";
import {
    buildTutorSystemPrompt,
    firstTutorQuestion,
    type TutorQuestion,
} from "./tutorPrompt";

// The chat panel only loads the first time a student opens it.
const AiChatPanel = dynamic(
    () => import("@tensorpass/aiconnect-react").then((m) => m.AiChatPanel),
    { ssr: false },
);

export default function AskAiButton({ question }: { question: TutorQuestion }) {
    const [open, setOpen] = useState(false);
    // `system` is read when the panel mounts, so build it once per question.
    const system = useMemo(() => buildTutorSystemPrompt(question), [question]);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 hover:bg-violet-100 transition-colors"
            >
                <Sparkles size={12} />
                Ask AI to explain
            </button>

            {open && (
                <AiChatPanel
                    system={system}
                    open
                    hideLauncher
                    onOpenChange={(next) => setOpen(next)}
                    title={`Question ${question.number}`}
                    intro="Connect your own ChatGPT, Claude or Gemini and it explains this question with your answer and the answer key in front of it."
                    suggestions={[
                        firstTutorQuestion(question),
                        "Explain the concept this question tests",
                        "Give me a similar practice question",
                    ]}
                />
            )}
        </>
    );
}
