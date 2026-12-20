import { useEffect, useRef } from "react";
import filmeCel from "@/assets/filme/abertura-cel.mp4?url";
import filmePc from "@/assets/filme/abertura-pc.mp4?url";
import lenteCel from "@/assets/filme/lente-cel.webp?url";
import lentePc from "@/assets/filme/lente-pc.webp?url";
import { BotaoWhatsapp, Imagem, Ir } from "./blocos";

/** Vai de 0 a 1 entre dois pontos da rolagem, com entrada e saída suaves. */
const faixa = (p: number, de: number, ate: number) => {
  const t = Math.min(1, Math.max(0, (p - de) / (ate - de)));
  return t * t * (3 - 2 * t);
};

/** Parte da rolagem em que o filme anda. Depois dela vêm o flash e a foto pronta. */
const FIM_DO_FILME = 0.74;

type Conexao = { saveData?: boolean; effectiveType?: string };

/**
 * Abertura: a câmera entra pela lente, chega ao produto, o flash dispara e a foto fica pronta.
 * O filme é buscado depois do carregamento da página e anda com a rolagem, nos dois sentidos.
 * Sem JavaScript, sem o vídeo ou com movimento reduzido, a abertura usa imagens paradas.
 */
export function Abertura() {
  const cena = useRef<HTMLElement>(null);
  const filme = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = cena.current;
    const video = filme.current;
    if (!el || !video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let vivo = true;
    let quadro = 0;
    let antes = 0;
    let atual = -1;
    let buscando = false;
    let desistir = 0;
    let objeto = "";
    const escrito: Record<string, string> = {};

    const por = (nome: string, valor: number) => {
      const texto = valor.toFixed(3);
      if (escrito[nome] === texto) return;
      escrito[nome] = texto;
      el.style.setProperty(nome, texto);
    };

    const pintar = (agora: number) => {
      const palco = el.firstElementChild as HTMLElement;
      const r = el.getBoundingClientRect();
      const topo = parseFloat(getComputedStyle(palco).top) || 0;
      const alvo = Math.min(1, Math.max(0, (topo - r.top) / (r.height - palco.offsetHeight)));
      const dt = Math.min(64, agora - (antes || agora - 16));
      antes = agora;
      atual = atual < 0 ? alvo : atual + (alvo - atual) * (1 - Math.pow(0.84, dt / 16.667));
      if (Math.abs(alvo - atual) < 0.0004) atual = alvo;
      const p = atual;

      por("--intro", 1 - faixa(p, 0.06, 0.2));
      por("--fala", faixa(p, 0.4, 0.46) * (1 - faixa(p, 0.64, 0.7)));
      por("--foco", faixa(p, 0.5, 0.66));
      por("--flash", faixa(p, 0.735, 0.755) * (1 - faixa(p, 0.775, 0.85)));
      por("--revelada", p >= 0.755 ? 1 : 0);
      por("--fim", faixa(p, 0.765, 0.9));
      por("--lente", faixa(p, 0, 0.4));
      const ato = p > 0.8 ? "fim" : p > 0.2 ? "meio" : "inicio";
      if (el.dataset["ato"] !== ato) el.dataset["ato"] = ato;

      if (video.duration && !buscando) {
        const tempo = Math.min(1, p / FIM_DO_FILME) * (video.duration - 0.04);
        if (Math.abs(video.currentTime - tempo) > 0.018) {
          buscando = true;
          video.currentTime = tempo;
        }
      }
      quadro = atual === alvo ? 0 : requestAnimationFrame(pintar);
      if (!quadro) antes = 0;
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(pintar);
    };

    const pronto = () => {
      buscando = false;
      clearTimeout(desistir);
      if (el.dataset["filme"] !== "ok") el.dataset["filme"] = "ok";
      pedir();
    };
    const falhou = () => {
      buscando = false;
      clearTimeout(desistir);
      delete el.dataset["filme"];
    };

    const buscar = async () => {
      const rede = (navigator as Navigator & { connection?: Conexao }).connection;
      if (rede?.saveData || /2g/.test(rede?.effectiveType ?? "")) return;
      const emPe = matchMedia("(max-aspect-ratio: 4 / 5)").matches;
      try {
        const resposta = await fetch(emPe ? filmeCel : filmePc, {
          priority: "low",
        } as RequestInit);
        if (!resposta.ok) return;
        const dados = await resposta.blob();
        if (!vivo) return;
        objeto = URL.createObjectURL(new Blob([dados], { type: "video/mp4" }));
        video.addEventListener("seeked", pronto);
        video.addEventListener("error", falhou);
        video.addEventListener(
          "loadeddata",
          () => {
            buscando = true;
            video.currentTime = 0.03;
          },
          { once: true },
        );
        video.src = objeto;
        video.load();
        desistir = window.setTimeout(falhou, 8000);
      } catch {
        // Sem o filme, a abertura segue com as imagens paradas.
      }
    };
    const ocioso = () => {
      if ("requestIdleCallback" in window) {
        requestIdleCallback(() => void buscar(), { timeout: 2500 });
      } else {
        setTimeout(() => void buscar(), 800);
      }
    };
    if (document.readyState === "complete") ocioso();
    else addEventListener("load", ocioso, { once: true });

    pedir();
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    return () => {
      vivo = false;
      clearTimeout(desistir);
      cancelAnimationFrame(quadro);
      removeEventListener("load", ocioso);
      removeEventListener("scroll", pedir);
      removeEventListener("resize", pedir);
      if (objeto) URL.revokeObjectURL(objeto);
    };
  }, []);

  return (
    <section className="cena" ref={cena} data-ato="inicio" aria-labelledby="titulo">
      <div className="cena-palco">
        <picture className="cena-lente">
          <source media="(max-aspect-ratio: 4/5)" srcSet={lenteCel} width={720} height={1280} />
          <img
            src={lentePc}
            width={1600}
            height={900}
            alt="Lente de câmera vista de frente, com o diafragma se abrindo"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <video
          ref={filme}
          className="cena-filme"
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="cena-sombra" aria-hidden="true" />
        <div className="cena-intro">
          <h1 id="titulo">Fotografia de produtos em São Paulo</h1>
          <p>
            Fotos para loja virtual, marketplace e campanha. Você envia o produto, nós vamos até
            você ou fotografamos juntos em estúdio.
          </p>
          <div className="botoes">
            <BotaoWhatsapp className="claro" />
            <Ir href="/portfolio" className="botao linha">
              Ver o portfólio
            </Ir>
          </div>
        </div>
        <p className="cena-fala">A luz certa mostra o que o cliente não pode tocar.</p>
        <div className="cena-visor visor" aria-hidden="true" />
        <div className="cena-pronta">
          <div className="cena-foto">
            <Imagem id="frasco-chuva" sizes="(width < 48rem) 92vw, 56vw" />
          </div>
          <div className="cena-fim">
            <h2>E a foto está pronta para vender.</h2>
            <p>Cor fiel, luz sob controle e textura à vista, em todos os itens do seu catálogo.</p>
            <div className="botoes">
              <BotaoWhatsapp />
            </div>
          </div>
        </div>
        <div className="cena-flash" aria-hidden="true" />
      </div>
    </section>
  );
}
