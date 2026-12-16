"use client";

// One AI Connect client per page. The student's own ChatGPT, Claude, Gemini or
// OpenRouter account answers, so the site pays nothing for the tutor.
import { useState } from "react";
import type { ReactNode } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";

function createClient() {
    const siteKey = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY;
    return siteKey ? new AiConnect({ siteKey }) : new AiConnect();
}

export default function AiTutorProvider({ children }: { children: ReactNode }) {
    const [client] = useState(createClient);
    return <AiConnectProvider client={client}>{children}</AiConnectProvider>;
}
