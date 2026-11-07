import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Mic,
  Square,
  VolumeX,
  ArrowUp,
  X,
  LogIn,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { speakToJoyce, cancelJoyce } from "@/lib/joyce/functions";
import { WELCOME } from "@/lib/joyce/core";
import "./joyce.css";

type Recognition = {
  start: () => void;
  abort: () => void;
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult:
    | ((event: {
        results: ArrayLike<ArrayLike<{ transcript: string }>>;
      }) => void)
    | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};
type State = "ready" | "listening" | "thinking" | "speaking" | "error";

export function JoyceSession() {
  const [state, setState] = useState<State>("ready");
  const [menu, setMenu] = useState(false);
  const [transcript, setTranscript] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [muted, setMuted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [history, setHistory] = useState<{ who: string; text: string }[]>([]);
  const [typed, setTyped] = useState("");
  const recognition = useRef<Recognition | null>(null);
  const request = useRef<string | null>(null);
  const epoch = useRef(0);
  const playback = useRef(0);
  const active = useRef(false);
  const started = useRef(false);
  const mutedRef = useRef(false);
  const mounted = useRef(true);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  function abortRecognition() {
    const current = recognition.current;
    recognition.current = null;
    if (current) {
      // Some engines synchronously emit aborted/error/end from abort().
      current.onresult = current.onerror = current.onend = null;
      current.abort();
    }
  }
  function cancelPlayback() {
    playback.current++;
    window.speechSynthesis?.cancel();
  }
  function cancelPending() {
    const id = request.current;
    request.current = null;
    if (id) void cancelJoyce({ data: { requestId: id } }).catch(() => {});
  }
  function stop() {
    active.current = false;
    epoch.current++;
    abortRecognition();
    cancelPlayback();
    cancelPending();
    if (mounted.current) setState("ready");
  }

  useEffect(() => {
    mounted.current = true;
    try {
      const pref = JSON.parse(
        localStorage.getItem("joyce-accessibility") ?? "{}",
      );
      setTranscript(!!pref.transcript || !!pref.muted);
      setReduced(!!pref.reduced);
      setMuted(!!pref.muted);
      mutedRef.current = !!pref.muted;
      if (pref.transcript || pref.muted) setMenu(true);
    } catch {
      /* Storage can be unavailable in private or restricted contexts. */
    }
    setLoaded(true);
    const backgrounded = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", backgrounded);
    return () => {
      mounted.current = false;
      stop();
      document.removeEventListener("visibilitychange", backgrounded);
    };
    // Refs let cleanup cancel the current turn rather than the mount-time turn.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    mutedRef.current = muted;
    if (loaded) {
      try {
        localStorage.setItem(
          "joyce-accessibility",
          JSON.stringify({ version: 1, transcript, reduced, muted }),
        );
      } catch {
        /* Keep the session usable without storage. */
      }
    }
  }, [transcript, reduced, muted, loaded]);
  useEffect(() => {
    if (menu) closeButton.current?.focus();
  }, [menu]);

  function closeMenu() {
    setMenu(false);
    menuButton.current?.focus();
  }
  function say(text: string, then?: () => void) {
    setHistory((items) => [...items.slice(-23), { who: "Joyce", text }]);
    cancelPlayback();
    if (mutedRef.current || !window.speechSynthesis) {
      setState("ready");
      if (!window.speechSynthesis) {
        setMenu(true);
        setTranscript(true);
      }
      then?.();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    const token = epoch.current,
      voiceToken = playback.current;
    const current = () =>
      mounted.current &&
      token === epoch.current &&
      voiceToken === playback.current;
    utterance.lang = "en-US";
    utterance.rate = 1;
    setState("speaking");
    utterance.onend = () => {
      if (current()) {
        setState("ready");
        then?.();
      }
    };
    utterance.onerror = () => {
      if (current()) {
        active.current = false;
        setState("error");
        setMenu(true);
        setTranscript(true);
      }
    };
    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      active.current = false;
      setState("error");
      setMenu(true);
      setTranscript(true);
    }
  }
  function listen() {
    if (!active.current || !mounted.current || document.hidden) return;
    abortRecognition();
    const browser = window as SpeechWindow;
    const Constructor =
      browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!Constructor) {
      active.current = false;
      setMenu(true);
      setTranscript(true);
      say(
        "Speech recognition is unavailable in this browser. Accessible text input is available.",
      );
      return;
    }
    const recognizer = new Constructor();
    recognition.current = recognizer;
    recognizer.continuous = false;
    recognizer.interimResults = false;
    recognizer.lang = "en-US";
    let received = false;
    const token = epoch.current;
    const current = () =>
      token === epoch.current &&
      recognition.current === recognizer &&
      mounted.current;
    recognizer.onresult = (event) => {
      if (!current()) return;
      received = true;
      const text = event.results[0]?.[0]?.transcript?.trim();
      if (text && /^(stop|cancel|be quiet|stop listening)[.!?]?$/i.test(text)) {
        stop();
        return;
      }
      if (text) void submit(text);
    };
    recognizer.onerror = (event) => {
      if (!current()) return;
      received = true;
      active.current = false;
      abortRecognition();
      if (event.error === "aborted" || event.error === "no-speech") {
        setState("ready");
        return;
      }
      setMenu(true);
      setTranscript(true);
      say(
        event.error === "not-allowed" || event.error === "service-not-allowed"
          ? "Microphone access is needed to speak with Joyce. Enable it in site permissions or use accessibility input."
          : "I could not hear that. Tap the microphone to try again.",
      );
    };
    recognizer.onend = () => {
      if (current() && !received) {
        recognition.current = null;
        active.current = false;
        setState("ready");
      }
    };
    try {
      recognizer.start();
      setState("listening");
    } catch {
      active.current = false;
      abortRecognition();
      setState("error");
      setMenu(true);
      setTranscript(true);
    }
  }
  async function submit(text: string) {
    const token = ++epoch.current;
    abortRecognition();
    cancelPlayback();
    cancelPending();
    const id = crypto.randomUUID();
    request.current = id;
    setHistory((items) => [...items.slice(-23), { who: "You", text }]);
    setState("thinking");
    try {
      const result = await speakToJoyce({ data: { text, requestId: id } });
      if (token !== epoch.current || !mounted.current) return;
      request.current = null;
      say(result.answer, () => {
        if (active.current) listen();
      });
    } catch (error) {
      if (token !== epoch.current || !mounted.current) return;
      request.current = null;
      active.current = false;
      setMenu(true);
      setTranscript(true);
      say(
        error instanceof Error
          ? error.message
          : "The agent connection is unavailable.",
      );
    }
  }
  function begin() {
    if (state !== "ready" && state !== "error") {
      stop();
      return;
    }
    active.current = true;
    epoch.current++;
    if (!started.current) {
      started.current = true;
      say(WELCOME + ". I'm Joyce. Tell me what you're building.", listen);
    } else listen();
  }
  function toggleMute() {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    cancelPlayback();
    if (state === "speaking") {
      active.current = false;
      setState("ready");
    }
    if (next) {
      setTranscript(true);
      setMenu(true);
    }
  }

  return (
    <main
      className={"joyce-stage" + (reduced ? " joyce-reduced" : "")}
      data-state={state}
    >
      <h1 className="sr-only">PlatFormula.One voice accelerator</h1>
      <div className="joyce-atmosphere" aria-hidden="true" />
      <button
        className="joyce-presence"
        onClick={begin}
        aria-label={
          state === "ready" || state === "error"
            ? "Begin speaking with Joyce"
            : "Interrupt Joyce"
        }
        aria-describedby="joyce-state"
      >
        <span className="joyce-halo" aria-hidden="true" />
        <span className="joyce-ring joyce-ring-one" aria-hidden="true" />
        <span className="joyce-ring joyce-ring-two" aria-hidden="true" />
        <span className="joyce-core" aria-hidden="true">
          <Mic size={28} />
        </span>
      </button>
      <p id="joyce-state" className="sr-only" role="status" aria-live="polite">
        {state}
      </p>
      <nav className="joyce-controls" aria-label="Voice controls">
        <button
          onClick={stop}
          aria-label="Stop speaking and cancel pending turn"
        >
          <Square size={18} />
        </button>
        <button
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label="Mute Joyce"
        >
          <VolumeX size={20} />
        </button>
        <button
          ref={menuButton}
          onClick={() => (menu ? closeMenu() : setMenu(true))}
          aria-expanded={menu}
          aria-controls="joyce-accessibility"
          aria-label="Accessibility"
        >
          <Accessibility size={22} />
        </button>
      </nav>
      {menu && (
        <section
          className="joyce-accessibility"
          id="joyce-accessibility"
          aria-label="Accessibility options"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              closeMenu();
            }
          }}
        >
          <div className="joyce-menu-heading">
            <h2>Accessibility</h2>
            <button
              ref={closeButton}
              onClick={closeMenu}
              aria-label="Close accessibility"
            >
              <X size={20} />
            </button>
          </div>
          <label>
            <input
              type="checkbox"
              checked={transcript}
              onChange={(event) => setTranscript(event.target.checked)}
            />{" "}
            Show conversation and typed input
          </label>
          <label>
            <input
              type="checkbox"
              checked={reduced}
              onChange={(event) => setReduced(event.target.checked)}
            />{" "}
            Reduce motion
          </label>
          <label>
            <input type="checkbox" checked={muted} onChange={toggleMute} /> Text
            without spoken audio
          </label>
          <Link to="/login" className="joyce-signin">
            <LogIn size={18} /> Sign in to company memory
          </Link>
          {transcript && (
            <>
              <div
                className="joyce-transcript"
                role="log"
                aria-live={muted ? "polite" : "off"}
                aria-label="Conversation"
              >
                {history.map((item, index) => (
                  <p key={index}>
                    <strong>{item.who}: </strong>
                    {item.text}
                  </p>
                ))}
              </div>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (typed.trim()) {
                    active.current = false;
                    void submit(typed.trim());
                    setTyped("");
                  }
                }}
              >
                <input
                  aria-label="Message Joyce"
                  value={typed}
                  onChange={(event) => setTyped(event.target.value)}
                  maxLength={4000}
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  disabled={!typed.trim() || state === "thinking"}
                >
                  <ArrowUp size={20} />
                </button>
              </form>
            </>
          )}
        </section>
      )}
    </main>
  );
}
