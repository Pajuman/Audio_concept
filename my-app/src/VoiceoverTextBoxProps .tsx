import { useEffect, useRef, useState } from "react";
import "./VoiceoverTextBox.css";

type TextArea = {
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex?: number;
};

type VoiceoverTextBoxProps = {
  text: string;
  duration: number;
  audioSrc: string;
  area: TextArea;
  className?: string;
};

export function VoiceoverTextBox({
  text,
  duration,
  audioSrc,
  area,
  className = "",
}: VoiceoverTextBoxProps) {
  const [visibleText, setVisibleText] = useState("");
  const [started, setStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // čekání na první klik
  useEffect(() => {
    const handleClick = () => {
      setStarted(true);
    };

    window.addEventListener("click", handleClick, { once: true });

    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, []);

  // spuštění po kliknutí
  useEffect(() => {
    if (!started) return;

    setVisibleText("");

    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    audio.muted = false;
    audio.volume = 1;

    audio.play().catch(() => {
      console.warn("Audio play blocked");
    });

    if (duration === 0 || text.length === 0) {
      setVisibleText(text);
      return;
    }

    const intervalMs = duration / text.length;
    let index = 0;

    const intervalId = window.setInterval(() => {
      index++;
      setVisibleText(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(intervalId);
      }
    }, intervalMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [started, text, duration, audioSrc]);

  return (
    <div
      className={`voiceover-text-box ${className}`}
      style={{
        left: area.x,
        top: area.y,
        width: area.width,
        height: area.height,
        zIndex: area.zIndex ?? 50,
      }}
    >
      <audio ref={audioRef} src={audioSrc} preload="auto" />

      <div className="voiceover-text-box__content">
        {visibleText}
        {visibleText.length < text.length && started && (
          <span className="voiceover-text-box__cursor">|</span>
        )}
      </div>
    </div>
  );
}