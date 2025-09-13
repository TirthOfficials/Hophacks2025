"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useGame } from "../../context/ GameContext.js";

export default function ScanPage() {
  const params = useSearchParams();
  const router = useRouter();
  const { markFound } = useGame();
  const hasScanned = useRef(false); // ✅ guard to prevent infinite loop

  useEffect(() => {
    if (hasScanned.current) return; // ✅ don't run twice
    hasScanned.current = true;

    const loc = params.get("loc");
    if (loc) {
      markFound(loc); // mark location as found
      router.replace("/?justFound=" + loc); // redirect back to homepage
    } else {
      router.replace("/"); // fallback if no loc
    }
  }, [params, markFound, router]);

  return <p className="p-6 text-center">Scanning NFC tag...</p>;
}
