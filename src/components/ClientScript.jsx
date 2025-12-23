"use client";

import { useEffect } from "react";

export default function ClientScript() {
    useEffect(() => {
        //client-side only code
        console.log("Client-side script loaded");
        import("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);

    return null;
}
