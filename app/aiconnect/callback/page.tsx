"use client";

// Return page for AI Connect web sign-ins (OpenRouter, TensorPass). Without it the
// provider returns to the page the sign-in started from with ?code=&state=, which
// drops the results page's ?sessionId and makes it 404.
import { useEffect } from "react";
import { finishSignIn } from "@tensorpass/aiconnect/callback";

export default function AiConnectCallbackPage() {
    useEffect(() => {
        finishSignIn();
    }, []);

    return (
        <p className="mx-auto mt-10 max-w-md px-4 text-center text-sm text-slate-500">
            Finishing sign-in…
        </p>
    );
}
