"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import { Phone, PhoneOff, Delete } from "lucide-react";
import { buildUssdResponse } from "@/lib/ussd/menu";

export const DEMO_CODE = "*123#";

// Demo values only. Replace with real numbers if this ever goes live.
const DEMO_CONTACTS = { helpline: "0000", emergency: "0000" };

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

type Props = {
  hint: string;
  typeCodeLabel: string;
  note: string;
};

type Mode = "dial" | "session" | "error";

export default function UssdDemo({ hint, typeCodeLabel, note }: Props) {
  const [mode, setMode] = useState<Mode>("dial");
  const [typed, setTyped] = useState("");
  const [path, setPath] = useState<string[]>([]);
  const [reply, setReply] = useState("");

  const ussd = useMemo(
    () =>
      mode === "session"
        ? buildUssdResponse(path.join("*"), DEMO_CONTACTS)
        : null,
    [mode, path]
  );

  const isEnd = ussd?.reply.startsWith("END") ?? false;
  const body = ussd ? ussd.reply.replace(/^(CON|END) /, "") : "";

  const reset = () => {
    setMode("dial");
    setTyped("");
    setPath([]);
    setReply("");
  };

  const press = (key: string) => {
    if (mode === "dial") setTyped((v) => (v + key).slice(0, 12));
    else if (mode === "session" && !isEnd) setReply((v) => (v + key).slice(0, 3));
  };

  const backspace = () => {
    if (mode === "dial") setTyped((v) => v.slice(0, -1));
    else if (mode === "session" && !isEnd) setReply((v) => v.slice(0, -1));
  };

  const call = () => {
    if (mode === "dial") {
      if (typed === DEMO_CODE) {
        setPath([]);
        setReply("");
        setMode("session");
      } else if (typed) {
        setMode("error");
      }
    } else if (mode === "session") {
      if (isEnd) reset(); // acts as "OK"
      else if (reply) {
        setPath((p) => [...p, reply]);
        setReply("");
      }
    } else {
      reset();
    }
  };

  // Desktop convenience: type on a real keyboard while the phone is focused
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (/^[0-9*#]$/.test(e.key)) press(e.key);
    else if (e.key === "Backspace") backspace();
    else if (e.key === "Enter") call();
    else if (e.key === "Escape") reset();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Basic phone */}
      <div
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-label="Basic phone USSD demo"
        className="w-[17rem] rounded-[2.2rem] bg-[#2b2b33] p-4 shadow-2xl shadow-black/30 outline-none focus-visible:ring-4 focus-visible:ring-[#e11d74]/40"
      >
        <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-black/50" />

        {/* Screen */}
        <div
          role="status"
          aria-live="polite"
          className="h-48 overflow-y-auto whitespace-pre-wrap rounded-xl border-4 border-[#1c1c22] bg-[#cfe3c4] p-3 font-mono text-[13px] leading-5 text-[#1f2b1a]"
        >
          {mode === "dial" && (
            <p className="mt-10 break-all text-center text-2xl font-bold tracking-widest">
              {typed}
              <span className="animate-pulse">|</span>
            </p>
          )}

          {mode === "error" && (
            <p>Connection problem or invalid USSD code.</p>
          )}

          {mode === "session" && (
            <>
              <p>{body}</p>
              <p className="mt-3 border-t border-[#1f2b1a]/30 pt-2">
                {isEnd ? (
                  "[Call] = OK"
                ) : (
                  <>
                    {"> "}
                    {reply}
                    <span className="animate-pulse">_</span>
                  </>
                )}
              </p>
            </>
          )}
        </div>

        {/* Call / clear / end */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={call}
            aria-label="Call"
            className="flex h-11 items-center justify-center rounded-xl bg-[#16a34a] text-white transition active:scale-95"
          >
            <Phone size={20} />
          </button>
          <button
            type="button"
            onClick={backspace}
            aria-label="Clear"
            className="flex h-11 items-center justify-center rounded-xl bg-[#44444f] text-white transition active:scale-95"
          >
            <Delete size={20} />
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="End"
            className="flex h-11 items-center justify-center rounded-xl bg-[#dc2626] text-white transition active:scale-95"
          >
            <PhoneOff size={20} />
          </button>
        </div>

        {/* Keypad */}
        <div className="mt-2 grid grid-cols-3 gap-2">
          {KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => press(key)}
              className="h-11 rounded-xl bg-[#44444f] text-lg font-bold text-white transition active:scale-95 active:bg-[#5a5a67]"
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Helpers */}
      <p className="max-w-xs text-center text-sm leading-6 text-[#6e475b]">
        {hint}
      </p>

      {mode === "dial" && typed !== DEMO_CODE && (
        <button
          type="button"
          onClick={() => setTyped(DEMO_CODE)}
          className="rounded-xl border border-[#e8b6ce] bg-white px-5 py-3 text-sm font-bold text-[#9d174d] transition active:scale-95 hover:bg-[#fce7f3]"
        >
          {typeCodeLabel}
        </button>
      )}

      <p className="text-xs text-[#6e475b]/80">{note}</p>
    </div>
  );
}