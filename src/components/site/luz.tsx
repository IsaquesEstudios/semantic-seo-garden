import { useRef, type PointerEvent } from "react";
import type { IlustraId } from "@/data/ilustracoes";
import { Imagem } from "./blocos";

/** Foto em penumbra com um foco de luz que segue o mouse ou o dedo. Sem toque, a luz anda com a rolagem. */
export function Luz({ id, sizes }: { id: IlustraId; sizes: string }) {
  const caixa = useRef<HTMLDivElement>(null);
  const mover = (e: PointerEvent) => {
    const el = caixa.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.classList.add("viva");
    el.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div className="luz" ref={caixa} onPointerMove={mover} onPointerDown={mover}>
      <Imagem id={id} sizes={sizes} />
      <Imagem id={id} sizes={sizes} alt="" className="acesa" />
    </div>
  );
}
