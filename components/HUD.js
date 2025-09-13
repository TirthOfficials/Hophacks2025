"use client";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useMemo } from "react";
import { useGame } from "../context/ GameContext.js";
import { CheckCircle2, Circle, RefreshCw } from "lucide-react";


export function HUD() {
const { locations, foundSet, foundCount, total, resetProgress } = useGame();
const params = useSearchParams();
const justFound = params.get("justFound");


const pct = useMemo(() => (total ? Math.round((foundCount / total) * 100) : 0), [foundCount, total]);


useEffect(() => {
if (justFound) {
const duration = 700;
const end = Date.now() + duration;
const frame = () => {
if (Date.now() < end) {
const el = document.createElement("div");
el.className = "confetti";
el.style.left = Math.random() * 100 + "%";
document.body.appendChild(el);
setTimeout(() => el.remove(), 800);
requestAnimationFrame(frame);
}
};
frame();
}
}, [justFound]);


return (
<motion.aside
initial={{ y: 40, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ delay: 0.3, duration: 0.5 }}
className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92vw] max-w-3xl rounded-2xl bg-white/10 backdrop-blur border border-white/15 shadow-xl p-4"
>
<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
<div>
<h2 className="text-white font-bold tracking-wide">Progress: {foundCount}/{total}</h2>
<div className="h-3 bg-white/15 rounded-full mt-2 overflow-hidden">
<div className="h-full bg-lime-400 rounded-full transition-all" style={{ width: `${pct}%` }} />
</div>
</div>
<button
onClick={resetProgress}
className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20"
title="Reset progress"
>
<RefreshCw className="w-4 h-4" /> Reset
</button>
</div>


<div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
{locations.map((loc) => (
<div key={loc.id} className="flex items-center gap-2 text-white/90">
{foundSet.has(loc.id) ? <CheckCircle2 className="text-lime-400" /> : <Circle className="text-red-400" />}
<span className="truncate">{loc.name}</span>
</div>
))}
</div>
</motion.aside>
);
}