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
  duration: number; // ms; 0 = text ihned
  audioSrc: string;
  area: TextArea;
  autoPlay?: boolean;
  className?: string;
};

export function VoiceoverTextBox({
  text,
  duration,
  audioSrc,
  area,
  autoPlay = true,
  className = "",
}: VoiceoverTextBoxProps) {
  const [visibleText, setVisibleText] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setVisibleText("");

    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;

    if (autoPlay) {
      audio.play().catch(() => {
        // Autoplay může být prohlížečem zablokovaný.
      });
    }

    if (duration === 0 || text.length === 0) {
      setVisibleText(text);
      return;
    }

    const intervalMs = duration / text.length;
    let index = 0;

    const intervalId = window.setInterval(() => {
      index += 1;
      setVisibleText(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(intervalId);
      }
    }, intervalMs);

    return () => {
      window.clearInterval(intervalId);
      audio.pause();
      audio.currentTime = 0;
    };
  }, [text, duration, audioSrc, autoPlay]);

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
        {visibleText.length < text.length && (
          <span className="voiceover-text-box__cursor">|</span>
        )}
      </div>
    </div>
  );
}