"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { LogoMark } from "@/components/Logo";
import { Chat } from "@/components/Chat";
import { Sheet, type SheetMode } from "@/components/Sheet";
import { productToBagItem, useBag } from "@/components/BagProvider";
import {
  AHA_CONFIG,
  cut,
  img,
  sampleNote,
  waLink,
} from "@/lib/config";
import {
  FLOORS,
  HERO,
  OCCASIONS,
  PRODUCTS,
  REELS,
  SILKS,
  STORIES,
} from "@/lib/data";

export function Site() {
  const { bag, bagPop, addItem, clearPop } = useBag();
  const [floor, setFloor] = useState(0);
  const [cat, setCat] = useState("All");
  const [sheet, setSheet] = useState<SheetMode>({ type: "closed" });
  const [slot, setSlot] = useState(0);

  const openProduct = useCallback((id: string) => {
    const p = PRODUCTS.find((x) => x.id === id);
    setSheet({
      type: "product",
      productId: id,
      colorIndex: 0,
      sizeIndex: p && p.sz.length === 1 ? 0 : -1,
    });
  }, []);

  const goFloor = useCallback((f: number, c = "All") => {
    setFloor(f);
    setCat(c);
  }, []);

  useEffect(() => {
    if (!bagPop) return;
    const t = setTimeout(clearPop, 500);
    return () => clearTimeout(t);
  }, [bagPop, clearPop]);

  const ratingStars = (() => {
    const rv = Math.round(+AHA_CONFIG.rating);
    return "★".repeat(rv) + "☆".repeat(5 - rv);
  })();

  return (
    <>
      <nav aria-label="Main">
        <a className="logo" href="#top">
          <LogoMark />
          <span>Shopping Mall</span>
        </a>
        <div className="links">
          <a href="#floors">Floors</a>
          <a href="#showroom">Showroom</a>
          <a href="#occasions">Occasions</a>
          <a href="#reels">Reels</a>
          <a href="#visit">Visit</a>
        </div>
        <button
          className={`bagbtn${bagPop ? " pop" : ""}`}
          type="button"
          onClick={() => setSheet({ type: "bag" })}
        >
          My bag<b>{bag.length}</b>
        </button>
      </nav>

      <Hero onOpenProduct={openProduct} />

      <section className="stories" aria-label="Shop by category">
        <div className="wrap scroller">
          {STORIES.map((s) => (
            <button
              key={s[0]}
              className="st"
              type="button"
              onClick={() => {
                goFloor(s[2], s[3]);
                document
                  .getElementById("showroom")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>
                <b style={{ backgroundImage: `url(${cut(s[1])})` }} />
              </span>
              {s[0]}
            </button>
          ))}
        </div>
      </section>

      <section className="band" id="floors">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>
                One building, <i>four floors</i>
              </h2>
              <p className="lede">
                Walk in for one saree, leave with the whole family dressed. Pick
                a floor to open its showroom.
              </p>
            </div>
          </div>
          <div className="floors">
            {FLOORS.map((f, i) => (
              <a
                key={f[0]}
                className="fc"
                href="#showroom"
                style={{ ["--c" as string]: f[3] } as CSSProperties}
                onClick={() => goFloor(i, "All")}
              >
                <span className="num">{i + 1}</span>
                <img src={cut(f[4])} alt="" loading="lazy" />
                <em>{f[1]}</em>
                <h3>{f[0]}</h3>
                <span>{f[2]}</span>
              </a>
            ))}
          </div>
          {AHA_CONFIG.showSampleNotes && (
            <p style={{ fontSize: 13, color: "var(--soft)", marginTop: 18 }}>
              Floor order is a sample, to confirm with the store.
            </p>
          )}
        </div>
      </section>

      <Showroom
        floor={floor}
        cat={cat}
        onFloor={goFloor}
        onOpenProduct={openProduct}
        onAdd={(p, el) => addItem(productToBagItem(p), el)}
        onReviewBag={() => setSheet({ type: "bag" })}
      />

      <section className="band occ" id="occasions">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>
                Shop by <i>occasion</i>
              </h2>
              <p className="lede">Tell us the function, we will dress you for it.</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                className="btn"
                type="button"
                aria-label="Previous"
                onClick={() =>
                  document
                    .getElementById("occ")
                    ?.scrollBy({ left: -300, behavior: "smooth" })
                }
              >
                ←
              </button>
              <button
                className="btn"
                type="button"
                aria-label="Next"
                onClick={() =>
                  document
                    .getElementById("occ")
                    ?.scrollBy({ left: 300, behavior: "smooth" })
                }
              >
                →
              </button>
            </div>
          </div>
          <div className="scroller" id="occ" style={{ marginTop: 32 }}>
            {OCCASIONS.map((o) => (
              <a
                key={o[0]}
                className="card"
                href={waLink(`Hello AHA, I need outfits for a ${o[0]}`)}
              >
                <img src={img(o[2])} alt={o[0]} loading="lazy" />
                <div>
                  <b>{o[0]}</b>
                  <span>{o[1]}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <SilkRoom />

      <section className="band" id="reels">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>
                Fresh from <i>our reels</i>
              </h2>
              <p className="lede">
                New arrivals go on Instagram first. Tap to watch.
              </p>
            </div>
            <a
              className="btn"
              href={AHA_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow {AHA_CONFIG.instagramHandle}
            </a>
          </div>
          <div className="scroller" style={{ marginTop: 32 }}>
            {REELS.map((r) => (
              <a
                key={r[0]}
                className="reel"
                href={`https://www.instagram.com/reel/${r[0]}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={img(r[2])} alt="" loading="lazy" />
                <span className="who">
                  <i>
                    <LogoMark width={22} height={12} />
                  </i>
                  ahashoppingmall
                </span>
                <span className="pl" />
                <p>{r[1]}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap svc">
          <div className="sv a">
            <img className="ph" src={cut("w_yellow")} alt="" />
            <div className="tx">
              <h3 style={{ fontSize: "clamp(28px,3vw,40px)" }}>
                Shop on a <i style={{ color: "var(--goldl)" }}>video call</i>
              </h3>
              <p style={{ color: "#c9d1e6" }}>
                Can&apos;t come to M.G. Road? Our staff walk you through the floors
                on WhatsApp video and show every saree up close.
              </p>
              <div className="slots">
                {AHA_CONFIG.videoSlots.map((s, i) => (
                  <button
                    key={s}
                    className="slot"
                    type="button"
                    aria-pressed={i === slot}
                    onClick={() => setSlot(i)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <a
                className="btn wa"
                href={waLink(
                  `Hello AHA, I want to book a video call shopping slot: ${AHA_CONFIG.videoSlots[slot]}`,
                )}
              >
                Book this slot
              </a>
            </div>
          </div>
          <div className="sv b">
            <img className="ph" src={cut("w_emerald")} alt="" />
            <div className="tx">
              <h3 style={{ fontSize: "clamp(28px,3vw,40px)" }}>
                Every size, <i>S to 5XL</i>
              </h3>
              <p style={{ color: "var(--soft)" }}>
                Kurtis, gowns and sets on the women&apos;s floor go all the way to
                5XL. Kids from newborn to 15 years.
              </p>
              <div className="sizes">
                {["S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"].map((s) => (
                  <span
                    key={s}
                    className={["3XL", "4XL", "5XL"].includes(s) ? "hl" : undefined}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a className="btn dark" href="#showroom">
                Shop all sizes
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="visit" style={{ background: "var(--stone)" }}>
        <div className="wrap visit">
          <div>
            <h2>
              Come see all <i>four floors</i>
            </h2>
            <dl className="facts">
              <dt>Address</dt>
              <dd>{AHA_CONFIG.address}</dd>
              <dt>Landmark</dt>
              <dd>{AHA_CONFIG.landmark}</dd>
              <dt>Timings</dt>
              <dd>{sampleNote(AHA_CONFIG.timings)}</dd>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${AHA_CONFIG.phone.replace(/[^+\d]/g, "")}`}>
                  {AHA_CONFIG.phone}
                </a>
                {AHA_CONFIG.showSampleNotes ? " (sample)" : ""}
              </dd>
              <dt>Family</dt>
              <dd>{AHA_CONFIG.family}</dd>
            </dl>
            <div
              style={{
                display: "flex",
                gap: 10,
                flexWrap: "wrap",
                marginTop: 26,
              }}
            >
              <a
                className="btn red"
                href={AHA_CONFIG.mapsLink}
                target="_blank"
                rel="noopener"
              >
                Get directions
              </a>
              <a className="btn wa" href={waLink("Hello AHA Shopping Mall")}>
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="rate">
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 18,
                flexWrap: "wrap",
              }}
            >
              <b>{AHA_CONFIG.rating}</b>
              <div>
                <div className="stars" aria-label={`${AHA_CONFIG.rating} out of 5`}>
                  {ratingStars}
                </div>
                <span style={{ color: "var(--soft)", fontSize: 14 }}>
                  {AHA_CONFIG.reviewCount} Google reviews
                </span>
              </div>
            </div>
            <p style={{ color: "var(--soft)" }}>
              Loved your visit? Read what other families say, and leave a review
              after shopping.
            </p>
            <a
              className="btn"
              href={AHA_CONFIG.reviewsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read reviews on Google
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="big">
            AHA<i>.</i>
          </div>
          <div className="row">
            <span>AHA Shopping Mall, M.G. Road, Vijayawada</span>
            {AHA_CONFIG.showSampleNotes && (
              <span>
                Stand-in photos and product names for now. Sample phone and
                timings.
              </span>
            )}
            <a
              href={AHA_CONFIG.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              {AHA_CONFIG.instagramHandle}
            </a>
          </div>
        </div>
      </footer>

      <Sheet
        mode={sheet}
        onChange={setSheet}
        onClose={() => setSheet({ type: "closed" })}
      />
      <Chat />
    </>
  );
}

function Hero({ onOpenProduct }: { onOpenProduct: (id: string) => void }) {
  const [cur, setCur] = useState(0);
  const [fade, setFade] = useState(false);
  const [glassLeft, setGlassLeft] = useState<string | undefined>();
  const [styles, setStyles] = useState<
    { style: CSSProperties; labOpacity: number }[]
  >([]);
  const N = HERO.length;
  const reduceRef = useRef(false);
  const swipeRef = useRef({ sx: null as number | null, sw: false });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const spacing = () =>
    typeof window !== "undefined" && window.innerWidth < 700
      ? window.innerWidth * 0.34
      : Math.min(300, (typeof window !== "undefined" ? window.innerWidth : 1200) * 0.19);

  const layout = useCallback(
    (index: number) => {
      const s = spacing();
      const next = HERO.map((_, i) => {
        let d = i - index;
        if (d > N / 2) d -= N;
        if (d < -N / 2) d += N;
        const a = Math.abs(d);
        const sc = a === 0 ? 1 : a === 1 ? 0.66 : a === 2 ? 0.5 : 0.42;
        const x = d * s + (d ? Math.sign(d) * s * 0.25 : 0);
        return {
          style: {
            transform: `translateX(calc(-50% + ${x}px)) scale(${sc})`,
            opacity: a > 3 ? 0 : a === 0 ? 1 : a === 1 ? 0.75 : a === 2 ? 0.45 : 0.2,
            filter: a ? `saturate(${a === 1 ? 0.75 : 0.5})` : "none",
            zIndex: 10 - a,
            pointerEvents: (a > 2 ? "none" : "auto") as CSSProperties["pointerEvents"],
          },
          labOpacity: a > 1 ? 0 : 1,
        };
      });
      setStyles(next);
      if (typeof window !== "undefined" && window.innerWidth >= 700) {
        const side = index % 2 ? -1 : 1;
        setGlassLeft(
          side > 0
            ? `calc(50% + ${s * 0.55}px)`
            : `calc(50% - ${s * 0.55}px - min(340px,80vw))`,
        );
      } else {
        setGlassLeft(undefined);
      }
    },
    [N],
  );

  const go = useCallback(
    (d: number) => {
      setFade(true);
      const next = (cur + d + N) % N;
      setTimeout(
        () => {
          setCur(next);
          layout(next);
          setFade(false);
        },
        reduceRef.current ? 0 : 350,
      );
    },
    [cur, N, layout],
  );

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (!reduceRef.current) {
      timerRef.current = setInterval(() => {
        setCur((c) => {
          const next = (c + 1) % N;
          setFade(true);
          setTimeout(
            () => {
              layout(next);
              setFade(false);
            },
            reduceRef.current ? 0 : 350,
          );
          return next;
        });
      }, 4200);
    }
  }, [N, layout]);

  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layout(0);
    resetTimer();
    const onResize = () => layout(cur);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const h = HERO[cur];

  return (
    <header
      className="hero"
      id="top"
      onMouseEnter={() => timerRef.current && clearInterval(timerRef.current)}
      onMouseLeave={resetTimer}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          go(1);
          resetTimer();
        }
        if (e.key === "ArrowLeft") {
          go(-1);
          resetTimer();
        }
      }}
      tabIndex={0}
    >
      <div className="brand">Vijayawada · M.G. Road · Four floors</div>
      <div
        className="car"
        aria-roledescription="carousel"
        aria-label="Featured looks"
        onPointerDown={(e) => {
          swipeRef.current.sx = e.clientX;
          swipeRef.current.sw = false;
        }}
        onPointerUp={(e) => {
          if (swipeRef.current.sx === null) return;
          const d = e.clientX - swipeRef.current.sx;
          if (Math.abs(d) > 40) {
            swipeRef.current.sw = true;
            go(d < 0 ? 1 : -1);
            resetTimer();
            setTimeout(() => {
              swipeRef.current.sw = false;
            }, 50);
          }
          swipeRef.current.sx = null;
        }}
      >
        {HERO.map((slide, i) => (
          <button
            key={slide.id + slide.lab}
            className="mdl"
            type="button"
            aria-label={slide.lab}
            style={styles[i]?.style}
            onClick={() => {
              if (swipeRef.current.sw) return;
              if (i === cur) onOpenProduct(HERO[cur].id);
              else {
                setFade(true);
                setTimeout(
                  () => {
                    setCur(i);
                    layout(i);
                    setFade(false);
                    resetTimer();
                  },
                  reduceRef.current ? 0 : 350,
                );
              }
            }}
          >
            <img src={cut(slide.c)} alt={slide.lab} draggable={false} />
            <span className="lab" style={{ opacity: styles[i]?.labOpacity }}>
              {slide.lab}
            </span>
          </button>
        ))}
      </div>
      <div
        className={`glass${fade ? " fade" : ""}`}
        style={glassLeft ? { left: glassLeft } : undefined}
        aria-live="polite"
      >
        <small>{h.k}</small>
        {h.intro ? (
          <h1 dangerouslySetInnerHTML={{ __html: h.t }} />
        ) : (
          <h3 dangerouslySetInnerHTML={{ __html: h.t }} />
        )}
        <p>{h.p}</p>
        <div className="row">
          <button
            className="btn lite"
            type="button"
            onClick={() => onOpenProduct(h.id)}
          >
            View this look
          </button>
          <a className="btn" href="#floors">
            Explore floors
          </a>
        </div>
      </div>
      <div className="dots">
        {HERO.map((_, i) => (
          <i key={i} className={i === cur ? "on" : undefined} />
        ))}
      </div>
      <div className="cnav">
        <button
          type="button"
          aria-label="Previous look"
          onClick={() => {
            go(-1);
            resetTimer();
          }}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next look"
          onClick={() => {
            go(1);
            resetTimer();
          }}
        >
          →
        </button>
      </div>
    </header>
  );
}

function Showroom({
  floor,
  cat,
  onFloor,
  onOpenProduct,
  onAdd,
  onReviewBag,
}: {
  floor: number;
  cat: string;
  onFloor: (f: number, c?: string) => void;
  onOpenProduct: (id: string) => void;
  onAdd: (p: (typeof PRODUCTS)[0], el?: HTMLElement | null) => void;
  onReviewBag: () => void;
}) {
  const { bag } = useBag();
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: string | null;
    moved: boolean;
    startX: number;
    startY: number;
    ghost: HTMLImageElement | null;
  }>({ id: null, moved: false, startX: 0, startY: 0, ghost: null });

  const list = PRODUCTS.filter(
    (p) => p.f === floor && (cat === "All" || p.cat === cat),
  );
  const shown = list.length ? list : PRODUCTS.filter((p) => p.f === floor);

  useEffect(() => {
    if (stageRef.current) stageRef.current.scrollLeft = 0;
  }, [floor, cat]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.id) return;
      if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 8) {
        if (
          e.pointerType !== "mouse" &&
          Math.abs(e.clientX - d.startX) > Math.abs(e.clientY - d.startY)
        ) {
          d.id = null;
          return;
        }
        d.moved = true;
        const p = PRODUCTS.find((x) => x.id === d.id);
        if (!p) return;
        const gh = document.createElement("img");
        gh.className = "ghost";
        gh.src = cut(p.c);
        document.body.appendChild(gh);
        d.ghost = gh;
      }
      if (d.ghost) {
        d.ghost.style.left = `${e.clientX}px`;
        d.ghost.style.top = `${e.clientY}px`;
        const zone = document.getElementById("bagzone");
        if (zone) {
          const r = zone.getBoundingClientRect();
          zone.classList.toggle(
            "over",
            e.clientX > r.left &&
              e.clientX < r.right &&
              e.clientY > r.top &&
              e.clientY < r.bottom,
          );
        }
      }
    };

    const onUp = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.id) return;
      const p = PRODUCTS.find((x) => x.id === d.id);
      if (d.ghost) {
        const zone = document.getElementById("bagzone");
        if (zone && p) {
          const r = zone.getBoundingClientRect();
          if (
            e.clientX > r.left &&
            e.clientX < r.right &&
            e.clientY > r.top &&
            e.clientY < r.bottom
          ) {
            onAdd(p);
          }
          zone.classList.remove("over");
        }
        d.ghost.remove();
        d.ghost = null;
      } else if (!d.moved && p) {
        onOpenProduct(p.id);
      }
      d.id = null;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [onAdd, onOpenProduct]);

  const onPointerDown = (e: ReactPointerEvent, id: string) => {
    dragRef.current = {
      id,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      ghost: null,
    };
    if (e.pointerType === "mouse") e.preventDefault();
  };

  return (
    <section className="band show" id="showroom">
      <div className="wrap">
        <div className="head">
          <div>
            <h2>
              The showroom: <i>{FLOORS[floor][0]}</i>
            </h2>
            <p className="lede">
              Drag a look into the AHA bag, or tap + . Tap a look to see colours
              and sizes.
            </p>
          </div>
        </div>
        <div className="tabs" role="group" aria-label="Floors">
          {FLOORS.map((f, i) => (
            <button
              key={f[0]}
              className="tab"
              type="button"
              aria-pressed={i === floor}
              onClick={() => onFloor(i)}
            >
              {i + 1} · {f[0]}
            </button>
          ))}
        </div>
        <div className="showgrid">
          <div className="stage" ref={stageRef}>
            {shown.map((p) => (
              <div className="fig" key={p.id}>
                <div
                  className="im"
                  onPointerDown={(e) => onPointerDown(e, p.id)}
                >
                  <img
                    src={cut(p.c)}
                    alt={p.n}
                    draggable={false}
                    loading="lazy"
                  />
                </div>
                <div className="plinth" />
                <div className="tg">
                  <div>
                    <b>{p.n}</b>
                    {p.cat}
                  </div>
                  <button
                    type="button"
                    aria-label={`Add ${p.n} to bag`}
                    onClick={(e) => {
                      const imgEl = (e.currentTarget
                        .closest(".fig")
                        ?.querySelector("img") ?? null) as HTMLElement | null;
                      onAdd(p, imgEl);
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bagzone" id="bagzone">
            <div className="pbag">
              <div className="hd" />
              <div className="bd">
                <LogoMark width={64} height={30} />
              </div>
              <div className="ct">{bag.length}</div>
            </div>
            <div>
              <b style={{ font: "600 20px 'Playfair Display',serif" }}>
                Drop it in the bag
              </b>
              <div className="thumbs">
                {bag.length ? (
                  bag.slice(-5).map((b, i) => (
                    <img key={`${b.id}-${i}`} src={cut(b.c)} alt="" />
                  ))
                ) : (
                  <span style={{ fontSize: 13, color: "var(--soft)" }}>
                    Empty for now
                  </span>
                )}
              </div>
              <button
                className="btn red"
                type="button"
                style={{ width: "100%" }}
                onClick={onReviewBag}
              >
                Review and send
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SilkRoom() {
  const [active, setActive] = useState(0);

  return (
    <section className="band silk" id="silk">
      <div className="wrap">
        <h2>The silk room</h2>
        <p className="lede">
          Kanchi, Banarasi and soft silks, draped and waiting. Tap a saree to
          open it.
        </p>
        <div className="acc">
          {SILKS.map((s, i) => (
            <button
              key={s[0]}
              className={`ac${i === active ? " on" : ""}`}
              type="button"
              onClick={() => setActive(i)}
              onMouseOver={() => {
                if (window.matchMedia("(hover:hover)").matches) setActive(i);
              }}
            >
              <img src={img(s[0])} alt={s[1]} loading="lazy" />
              <span>
                {s[1]}
                <small>{s[2]}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
