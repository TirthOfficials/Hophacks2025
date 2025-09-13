import "../styles/globals.css";
import { Orbitron } from "next/font/google";
import { GameProvider } from "../context/ GameContext.js";
import MusicToggle from "../components/MusicToggle.js"; // new client component
import "mapbox-gl/dist/mapbox-gl.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-orbitron",
});

export const metadata = {
  title: "JHU Treasure Hunt",
  description: "NFC-powered campus hunt with 3D map",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${orbitron.variable} font-sans min-h-screen bg-grid relative`}
      >
        <GameProvider>
          {/* Header with music toggle */}
          <header className="flex justify-between items-center px-8 py-4">
            {/* <h1 className="text-3xl font-bold">JHU Scavenger Hunt</h1> */}
            <MusicToggle />
          </header>

          {children}
        </GameProvider>
      </body>
    </html>
  );
}
