"use client";
import { motion } from "framer-motion";
import { HUD } from "../components/HUD.js";
import dynamic from "next/dynamic";
import { useGame } from "../context/ GameContext.js";


const Map3D = dynamic(() => import("../components/Map3D.js"), { ssr: false });


export default function HomePage() {
const { foundCount, total } = useGame();


return (
<main className="relative min-h-screen overflow-hidden">
<div className="animated-gradient" />


<div className="container mx-auto px-4 py-6">
<motion.h1
initial={{ opacity: 0, y: -10 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
className="text-center text-3xl sm:text-5xl font-extrabold tracking-wider text-white drop-shadow-2xl"
>
JHU Treasure Hunt
</motion.h1>
<motion.p
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ delay: 0.2, duration: 0.6 }}
className="mt-2 text-center text-white/80"
>
Find all locations by tapping the NFC tags around campus.
</motion.p>
</div>


<div className="relative max-w-6xl mx-auto px-4">
<Map3D />
</div>


<HUD />


<footer className="absolute bottom-2 left-0 right-0 text-center text-xs text-white/60">

</footer>
</main>
);
}