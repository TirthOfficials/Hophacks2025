"use client";
import { useRef, useState } from "react";

export default function MusicToggle() {
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setMusicOn(!musicOn);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleMusic}
        className="px-3 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white text-sm shadow-md"
      >
        {musicOn ? "🔊 Music On" : "🔇 Music Off"}
      </button>
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}
