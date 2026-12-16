"use client";

// One AI Connect client per page. The student's own ChatGPT, Claude, Gemini or
// OpenRouter account answers, so the site pays nothing for the tutor.
import { useState } from "react";
import type { ReactNode } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";

// Sign-ins return to a fixed page, so pages whose query string matters
// (the results page needs ?sessionId) keep working.
const SIGN_IN_CALLBACK = "/aiconnect/callback";

function createClient() {
    const siteKey = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY;
    return new AiConnect({
        signInCallback: SIGN_IN_CALLBACK,
        ...(siteKey ? { siteKey } : {}),
    });
}

export default function AiTutorProvider({ children }: { children: ReactNode }) {
    const [client] = useState(createClient);
    return <AiConnectProvider client={client}>{children}</AiConnectProvider>;
}
