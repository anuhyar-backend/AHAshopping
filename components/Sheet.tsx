"use client";

import { useEffect, useState } from "react";
import { AHA_CONFIG, cut, img, waLink } from "@/lib/config";
import { FLOORS, PRODUCTS, type BagItem, type Product } from "@/lib/data";
import { productToBagItem, useBag } from "@/components/BagProvider";

export type SheetMode =
  | { type: "closed" }
  | { type: "product"; productId: string; colorIndex: number; sizeIndex: number }
  | { type: "bag" };

type Props = {
  mode: SheetMode;
  onChange: (mode: SheetMode) => void;
  onClose: () => void;
};

export function Sheet({ mode, onChange, onClose }: Props) {
  const { bag, addItem, removeAt } = useBag();
  const open = mode.type !== "closed";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const product =
    mode.type === "product"
      ? (PRODUCTS.find((p) => p.id === mode.productId) ?? null)
      : null;

  return (
    <>
      <div
        className={`scrim${open ? " on" : ""}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside className={`sheet${open ? " on" : ""}`} aria-label="Details">
        <button className="x" type="button" onClick={onClose} aria-label="Close">
          ×
        </button>
        {mode.type === "product" && product && (
          <ProductView
            product={product}
            colorIndex={mode.colorIndex}
            sizeIndex={mode.sizeIndex}
            onColor={(i) =>
              onChange({
                type: "product",
                productId: product.id,
                colorIndex: i,
                sizeIndex: mode.sizeIndex,
              })
            }
            onSize={(i) =>
              onChange({
                type: "product",
                productId: product.id,
                colorIndex: mode.colorIndex,
                sizeIndex: i,
              })
            }
            onAdd={(setError) => {
              if (mode.sizeIndex < 0) {
                setError("Please choose a size first.");
                return;
              }
              addItem(
                productToBagItem(
                  product,
                  product.cols[mode.colorIndex][0],
                  product.sz[mode.sizeIndex],
                ),
              );
              onChange({ type: "bag" });
            }}
          />
        )}
        {mode.type === "bag" && (
          <BagView bag={bag} onRemove={removeAt} onClose={onClose} />
        )}
      </aside>
    </>
  );
}

function ProductView({
  product,
  colorIndex,
  sizeIndex,
  onColor,
  onSize,
  onAdd,
}: {
  product: Product;
  colorIndex: number;
  sizeIndex: number;
  onColor: (i: number) => void;
  onSize: (i: number) => void;
  onAdd: (setError: (msg: string) => void) => void;
}) {
  const [error, setError] = useState("");

  return (
    <div className="qv">
      <div className="pi">
        <img src={cut(product.c)} alt={product.n} />
      </div>
      <div className="pd">
        <span style={{ fontSize: 13, color: "var(--soft)" }}>
          Floor {product.f + 1} · {FLOORS[product.f][0]} · {product.cat}
        </span>
        <h3>{product.n}</h3>
        <p style={{ color: "var(--soft)" }}>{product.d}</p>
        <div>
          <span className="lbl">Colour: {product.cols[colorIndex][0]}</span>
          <div className="opts">
            {product.cols.map((c, i) => (
              <button
                key={c[0]}
                className="dt"
                type="button"
                aria-label={c[0]}
                aria-pressed={i === colorIndex}
                style={{ background: c[1] }}
                onClick={() => onColor(i)}
              />
            ))}
          </div>
        </div>
        <div>
          <span className="lbl">Size</span>
          <div className="opts">
            {product.sz.map((s, i) => (
              <button
                key={s}
                className="opt"
                type="button"
                aria-pressed={i === sizeIndex}
                onClick={() => onSize(i)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <p style={{ color: "var(--red)", fontSize: 14, minHeight: 22 }}>{error}</p>
        <button
          className="btn red"
          type="button"
          onClick={() => {
            setError("");
            onAdd(setError);
          }}
        >
          Add to bag
        </button>
        <a
          className="btn wa"
          href={waLink(`Hello AHA, is the ${product.n} available?`)}
        >
          Ask on WhatsApp
        </a>
        <img
          src={img(product.i)}
          alt={`${product.n} worn`}
          style={{
            borderRadius: 18,
            aspectRatio: "4/3",
            objectFit: "cover",
            width: "100%",
          }}
          loading="lazy"
        />
        <p style={{ fontSize: 13, color: "var(--soft)" }}>
          Price and stock are confirmed on WhatsApp.
        </p>
      </div>
    </div>
  );
}

function BagView({
  bag,
  onRemove,
  onClose,
}: {
  bag: BagItem[];
  onRemove: (i: number) => void;
  onClose: () => void;
}) {
  const msg =
    "Hello AHA Shopping Mall, I would like to order:\n" +
    bag.map((b, i) => `${i + 1}. ${b.n} - ${b.col} - ${b.s}`).join("\n") +
    "\nPlease share price and availability.";

  return (
    <div className="bagv">
      <h3 style={{ fontSize: 42 }}>
        My <i>bag</i>
      </h3>
      <p style={{ color: "var(--soft)", marginTop: 6 }}>
        {bag.length} look{bag.length === 1 ? "" : "s"}, sent to the store on
        WhatsApp
      </p>
      {bag.length ? (
        <>
          {bag.map((b, i) => (
            <div className="line" key={`${b.id}-${i}`}>
              <img src={cut(b.c)} alt="" />
              <div>
                <b style={{ font: "600 18px 'Playfair Display',serif" }}>{b.n}</b>
                <br />
                <span style={{ fontSize: 14, color: "var(--soft)" }}>
                  {b.col} · {b.s}
                </span>
              </div>
              <button type="button" onClick={() => onRemove(i)}>
                Remove
              </button>
            </div>
          ))}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              marginTop: 24,
            }}
          >
            <a className="btn wa" href={waLink(msg)}>
              Send order on WhatsApp
            </a>
            <button className="btn" type="button" onClick={onClose}>
              Keep shopping
            </button>
            {AHA_CONFIG.showSampleNotes && (
              <p style={{ fontSize: 13, color: "var(--soft)" }}>
                Sample WhatsApp number for now.
              </p>
            )}
          </div>
        </>
      ) : (
        <>
          <p style={{ color: "var(--soft)", padding: "30px 0" }}>
            Your bag is empty. Drag a look from the showroom.
          </p>
          <button className="btn" type="button" onClick={onClose}>
            Back to the showroom
          </button>
        </>
      )}
    </div>
  );
}
