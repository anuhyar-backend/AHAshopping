"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AHA_CONFIG, cut, sampleNote } from "@/lib/config";

type Msg = { text: string; me?: boolean; imgs?: string[] };

const REPLIES: [RegExp, string, string[]?][] = [
  [
    /namaste|namaskaram|\bhi\b|hello|hai/i,
    "Namaskaram! Tell me who you are shopping for and the occasion, I will pick looks for you.",
  ],
  [
    /saree|silk|pattu|kanchi|banarasi/i,
    "For weddings try the Rani Kanchi, Paithani or Plum Banarasi. The Silk room has more.",
    ["w_pink", "w_yellow", "w_plum"],
  ],
  [
    /wedding|bride|marriage|pelli/i,
    "For the big day: bridal Banarasi or a red lehenga for her, an ivory achkan for him.",
    ["w_bride", "w_lehenga", "m_achkan"],
  ],
  [
    /frock|girl|papa|kid|child|boy|babu/i,
    "The kids floor has party frocks, daily frocks and sibling sets, newborn to 15 years.",
    ["k_denim", "k_rose", "k_pair"],
  ],
  [
    /men|sherwani|kurta|groom/i,
    "Men's floor: sherwanis, silk and cotton kurtas, jacket kurtas.",
    ["m_sherwani", "m_yellow", "m_jacket"],
  ],
  [/plus|5xl|4xl|xxl|big size/i, "Yes, kurtis, gowns and sets go up to 5XL.", ["w_emerald"]],
  [
    /video|call/i,
    'Book a WhatsApp video call from the "Shop on a video call" card and our staff will show you the floors live.',
  ],
  [/time|timing|open|close/i, `Open ${sampleNote(AHA_CONFIG.timings)}.`],
  [
    /where|address|location|map|route|shop/i,
    `${AHA_CONFIG.shortAddress}. Phone: ${AHA_CONFIG.phone}.`,
  ],
  [
    /price|cost|rate|how much|discount|offer/i,
    "Prices are shared on WhatsApp so they stay current. Fill your bag and send it in one tap.",
  ],
  [
    /twin|match|family|couple/i,
    "Fourth floor is all twinning: couple sets, father-son kurtas, mother-daughter lehengas.",
    ["f_couple", "k_pair"],
  ],
];

const QUICK = [
  "Wedding saree ideas",
  "Kids party frock",
  "Plus size?",
  "Video call shopping",
];

export function Chat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      text: "Namaskaram! I am the AHA Stylist. Ask me for outfit ideas, sizes or directions.",
    },
  ]);
  const [input, setInput] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [msgs]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const answer = (q: string) => {
    const hit = REPLIES.find((r) => r[0].test(q));
    setTimeout(() => {
      if (hit) {
        setMsgs((m) => [...m, { text: hit[1], imgs: hit[2] }]);
      } else {
        setMsgs((m) => [
          ...m,
          {
            text: "In the live site I will answer this with real AI. Try asking about sarees, weddings, kids, men, sizes or location.",
          },
        ]);
      }
    }, 450);
  };

  const send = (text: string) => {
    const v = text.trim();
    if (!v) return;
    setMsgs((m) => [...m, { text: v, me: true }]);
    setInput("");
    answer(v);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      <button className="fab" type="button" onClick={() => setOpen((o) => !o)}>
        <i style={{ backgroundImage: `url(${cut("w_bride")})` }} />
        Ask AHA Stylist
      </button>
      <div
        className={`chat${open ? " on" : ""}`}
        role="dialog"
        aria-label="AHA Stylist"
      >
        <div className="top">
          <b>AHA Stylist</b>
          <small>Demo replies. The live site uses real AI in Telugu and English.</small>
        </div>
        <div className="log" ref={logRef}>
          {msgs.map((m, i) => (
            <div key={i} className={`msg${m.me ? " me" : ""}`}>
              {m.text}
              {m.imgs && (
                <div className="imgs">
                  {m.imgs.map((n) => (
                    <img key={n} src={cut(n)} alt="" />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="quick">
          {QUICK.map((q) => (
            <button key={q} type="button" onClick={() => send(q)}>
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={onSubmit}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about sarees, sizes, timings…"
            autoComplete="off"
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </>
  );
}
