"use client";
import { motion } from "framer-motion";


export function Toast({ title, body }) {
return (
<motion.div
initial={{ y: 20, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
className="max-w-sm w-full rounded-2xl bg-white/90 text-black p-4 shadow-xl"
>
<div className="font-bold">{title}</div>
{body ? <div className="text-sm mt-1 text-black/70">{body}</div> : null}
</motion.div>
);
}