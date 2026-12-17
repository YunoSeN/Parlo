import { useEffect, useRef, useState } from "react";
import { ChevronRight, Mic, Square, Volume2, X } from "lucide-react";
import type { CefrLevel, LanguageOption, Scenario } from "../types";
import { LanguageFlagBadge } from "./LanguageFlagBadge";

function VoiceMemo() {
  const [status, setStatus] = useState<"idle" | "waiting" | "recording" | "error">("idle");
  const [clip, setClip] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      recorder.current?.stream.getTracks().forEach(track => track.stop());
    };
  }, []);
  useEffect(() => () => { if (clip) URL.revokeObjectURL(clip); }, [clip]);

  async function record() {
    if (status === "recording") {
      recorder.current?.stop();
      return;
    }
    setStatus("waiting");
    window.speechSynthesis?.cancel();
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      const capture = new MediaRecorder(stream);
      recorder.current = capture;
      capture.ondataavailable = event => {
        if (mounted.current && event.data.size) setClip(URL.createObjectURL(event.data));
      };
      capture.onstop = () => {
        capture.stream.getTracks().forEach(track => track.stop());
        if (mounted.current) setStatus("idle");
      };
      setClip("");
      capture.start();
      setStatus("recording");
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      setStatus("error");
    }
  }

  return (
    <>
      <button className="lavender" type="button" disabled={status === "waiting"} onClick={record}>
        {status === "recording" ? <><Square size={16}/>Stop recording</> :
          <><Mic size={17}/>{status === "waiting" ? "Waiting for microphone…" : clip ? "Try again" : "Record yourself"}</>}
      </button>
      {clip && <audio src={clip} controls aria-label="Your recording" />}
      <small role="status">{status === "error"
        ? "Couldn’t record. Check microphone access in your browser."
        : "Recordings stay on this device and disappear when you leave this phrase."}</small>
    </>
  );
}

export function SpeakingPractice({ scenario, language, level, onClose, onStart }: {
  scenario: Scenario;
  language: LanguageOption;
  level: CefrLevel;
  onClose: () => void;
  onStart: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [liveAvailable, setLiveAvailable] = useState<boolean | null>(null);
  const [audioError, setAudioError] = useState(false);
  const phrases = scenario.starterPhrases[language.code] ?? [];
  const phrase = phrases[index];

  useEffect(() => {
    dialog.current?.showModal();
    fetch("/api/health").then(res => res.json())
      .then(data => setLiveAvailable(Boolean(data.hasApiKey)))
      .catch(() => setLiveAvailable(false));
    return () => window.speechSynthesis?.cancel();
  }, []);

  const listen = () => {
    if (!window.speechSynthesis) return setAudioError(true);
    window.speechSynthesis.cancel();
    const sample = new SpeechSynthesisUtterance(phrase.text);
    sample.lang = language.speechLocale;
    sample.rate = 0.9;
    sample.onerror = event => {
      if (!["canceled", "interrupted"].includes(event.error)) setAudioError(true);
    };
    window.speechSynthesis.speak(sample);
  };

  return (
    <dialog className="practice" ref={dialog} onClose={onClose} aria-labelledby="practice-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <div className="practice-photo" style={scenario.imageUrl ? { backgroundImage: `linear-gradient(transparent, #101126), url("${scenario.imageUrl}")` } : undefined}>
          <button type="button" className="round-glass" aria-label="Close practice" onClick={() => dialog.current?.close()}><X/></button>
          <span><LanguageFlagBadge code={language.code}/> {language.name} · {level} · {scenario.durationLabel}</span>
          <h2 id="practice-title">{scenario.title}</h2>
        </div>
        <div className="practice-body">
          <p>{scenario.summary}</p>
          {phrase && <div className="practice-phrase" aria-live="polite">
            <div>
              <button type="button" onClick={listen}><Volume2 size={17}/> Listen</button>
              {phrases.length > 1 && <button type="button" onClick={() => {
                window.speechSynthesis?.cancel();
                setIndex((index + 1) % phrases.length);
                setAudioError(false);
              }}>Next phrase · {index + 1}/{phrases.length}<ChevronRight size={15}/></button>}
            </div>
            <strong lang={language.code}>{phrase.text}</strong>
            {phrase.reading && <p>{phrase.reading}</p>}
            <p>{phrase.meaning}</p>
            {audioError && <small>Speech playback is unavailable in this browser.</small>}
          </div>}
          <VoiceMemo key={index}/>
          {liveAvailable && <button className="glass-action" type="button" onClick={onStart}>Start live conversation</button>}
          {liveAvailable === false && <small>Live AI conversations need a Gemini API key on the server.</small>}
        </div>
      </div>
    </dialog>
  );
}
