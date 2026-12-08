import { responsiveSource } from "../lib/responsive-source";
import { createFileRoute } from "@tanstack/react-router";
import { memo, useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { OptimizedImage } from "../components/optimized-image";
import { getTrackedCheckoutUrl } from "../lib/checkout-tracking";

const IMG = "/assets/optimized-v1/";
const MOBILE_HERO_SOURCES = [400, 720, 960]
  .map(width => `/assets/fast/hero-cachacas-${width}.avif ${width}w`).join(", ");
const MOBILE_HERO_MEDIA = "(max-width: 520px)";
const PREMIUM_ART = "/Biblioteca de Cachaças Artesanais.webp";
const CHECKOUT_BASIC = "https://ggcheckout.app/checkout/v5/5SfdPOXyzhseBblYFSS4";
const CHECKOUT_PREMIUM = "https://ggcheckout.app/checkout/v5/EPvjTIozIE5MwFJWpL85";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "preconnect", href: "https://ggcheckout.app" },
      { rel: "dns-prefetch", href: "https://ggcheckout.app" },
      { rel: "preload", as: "image", media: MOBILE_HERO_MEDIA, type: "image/avif", imageSrcSet: MOBILE_HERO_SOURCES, imageSizes: "90vw", fetchPriority: "high" },
      { rel: "preload", as: "image", media: "(width > 520px)", type: "image/webp", imageSrcSet: responsiveSource("/Mockup Rústico da Biblioteca de Cachaças.webp"), imageSizes: "(max-width: 520px) 90vw, 560px", href: "/Mockup Rústico da Biblioteca de Cachaças.webp", fetchPriority: "high" },
    ],
    meta: [
      { title: "+300 Receitas de Cachaças Artesanais, Batidas Cremosas e Licores para o churrasco, a ceia e o Réveillon" },
      { name: "description", content: "Mais de 300 receitas de cachaças artesanais, batidas cremosas e licores para o churrasco, a ceia de Natal e o Réveillon. Básico com 80 videoaulas; Premium com 200 videoaulas e cinco bônus exclusivos." },
      { property: "og:title", content: "+300 Receitas de Cachaças Artesanais, Batidas Cremosas e Licores para o churrasco, a ceia e o Réveillon" },
      { property: "og:description", content: "Aprenda a preparar cachaças com frutas, batidas cremosas e licores em casa para o churrasco, a ceia de Natal e o Réveillon." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const bonuses = [
  ["BÔNUS 01", "bonus-1-600.webp", "Manual de Higiene e de Conservação", "Conheça os cuidados de higiene, armazenamento e conservação da sua cachaça."],
  ["BÔNUS 02", "bonus-2-600.webp", "Guia de Precificação e Apresentação Profissional", "Organize seus custos e aprimore a apresentação do seu produto artesanal."],
  ["BÔNUS 03", "bonus-3-600.webp", "50 Drinks e Coquetéis", "Explore 50 combinações para levar criatividade e tradição a cada brinde."],
  ["BÔNUS 04", "bonus-4-600.webp", "Guia de Madeiras e Sabores", "Descubra a influência de madeiras como carvalho, amburana, bálsamo e jequitibá."],
  ["BÔNUS 05", "bonus-5-600.webp", "Guia de Harmonização", "Conheça combinações de cachaças, pratos e petiscos para diferentes ocasiões."],
];


function TodayOffer() {
  return <div className="topbar" style={{ background: "linear-gradient(90deg,#6d0f0f,#a4161a 50%,#6d0f0f)", borderBottom: "3px solid #c9a227", color: "#fff8e1" }}>🎄 OFERTA DE FIM DE ANO — VÁLIDA ATÉ 31/12/2026 ✨</div>;
}

function XmasLights() {
  return (
    <div
      className="xmas-lights"
      aria-hidden="true"
      style={{
        height: 26,
        backgroundColor: "#14301f",
        borderBottom: "2px solid #c9a227",
        backgroundImage:
          "radial-gradient(circle at 12px 7px, #ff5a5a 5px, transparent 6px), radial-gradient(circle at 36px 7px, #2fbf4a 5px, transparent 6px), radial-gradient(circle at 60px 7px, #ffd23f 5px, transparent 6px), radial-gradient(circle at 24px 19px, #ffd23f 5px, transparent 6px), radial-gradient(circle at 48px 19px, #ff5a5a 5px, transparent 6px), radial-gradient(circle at 72px 19px, #2fbf4a 5px, transparent 6px)",
        backgroundSize: "84px 26px",
        backgroundRepeat: "repeat-x",
      }}
    />
  );
}

function XmasGarland() {
  return (
    <div className="xmas-garland" aria-hidden="true" style={{ textAlign: "center", fontSize: 16, letterSpacing: ".25em", lineHeight: 1.4, margin: "0 auto 16px", maxWidth: 560, padding: "8px 14px", borderRadius: 999, color: "#ffd76a", background: "linear-gradient(90deg,#14301f,#1d4a2c 50%,#14301f)", border: "1px solid #c9a227" }}>
      🎄 ✨ ⭐ 🎄 ✨ ⭐ 🎄 ✨ ⭐
    </div>
  );
}

function XmasDivider() {
  return (
    <div aria-hidden="true" style={{ textAlign: "center", color: "#c9a227", fontSize: 15, letterSpacing: ".4em", margin: "0 auto 18px" }}>
      🎄 ✨ ⭐ 🎄 ✨ ⭐
    </div>
  );
}

function Index() {
  const [basicCheckout, setBasicCheckout] = useState(CHECKOUT_BASIC);

  const [premiumCheckout, setPremiumCheckout] = useState(CHECKOUT_PREMIUM);

  const preparedLinks = useRef({ search: "", urls: new Set<string>() });
  const prepareUrl = useCallback((url: string, source?: string) => {
    const tracked = getTrackedCheckoutUrl(url, source);
    if (preparedLinks.current.search !== window.location.search) {
      preparedLinks.current = { search: window.location.search, urls: new Set() };
    }
    preparedLinks.current.urls.add(tracked);
    return tracked;
  }, []);

  useEffect(() => {
    setBasicCheckout(prepareUrl(CHECKOUT_BASIC));
    setPremiumCheckout(prepareUrl(CHECKOUT_PREMIUM));
  }, [prepareUrl]);

  const prepareCheckout = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    const link = event.currentTarget;
    const prepared = preparedLinks.current;
    if (prepared.search === window.location.search && prepared.urls.has(link.href)) return;
    // Attribution scripts may have decorated the anchor since the page loaded.
    link.href = prepareUrl(link.href, basicCheckout);
  }, [basicCheckout, prepareUrl]);

  useEffect(() => {
    const carousels = Array.from(document.querySelectorAll<HTMLElement>(".marquee, .testimonial-carousel"));
    const visible = new Set<HTMLElement>();
    const update = () => carousels.forEach(element => {
      const active = String(visible.has(element) && !document.hidden);
      if (element.dataset.active !== active) element.dataset.active = active;
    });
    if (!("IntersectionObserver" in window)) {
      carousels.forEach(element => visible.add(element));
      update();
      document.addEventListener("visibilitychange", update);
      return () => document.removeEventListener("visibilitychange", update);
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const element = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(element); else visible.delete(element);
      });
      update();
    }, { rootMargin: "150px" });
    carousels.forEach(element => observer.observe(element));
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <main className="cacha-page">
      <OfferContent basicCheckout={basicCheckout} premiumCheckout={premiumCheckout} prepareCheckout={prepareCheckout} />
    </main>
  );
}

type CheckoutClick = (event: MouseEvent<HTMLAnchorElement>) => void;

const OfferContent = memo(function OfferContent({ basicCheckout, premiumCheckout, prepareCheckout }: {
  basicCheckout: string;
  premiumCheckout: string;
  prepareCheckout: CheckoutClick;
}) {
  return (
    <>
      <TodayOffer />
      <XmasLights />

      <section className="hero" style={{ background: "radial-gradient(ellipse at 50% 0%, #ffe9a8 0%, transparent 55%), radial-gradient(ellipse at 0% 20%, rgba(164,22,26,.10) 0%, transparent 45%), radial-gradient(ellipse at 100% 20%, rgba(20,48,31,.12) 0%, transparent 45%), linear-gradient(180deg,#fdf3d8 0%,#fbeed3 60%,#f7e8c8 100%)", borderBottom: "3px solid #c9a227" }}>
        <XmasGarland />
        <div aria-hidden="true" style={{ textAlign: "center", color: "#c9a227", fontSize: 15, letterSpacing: ".45em", margin: "0 auto 10px" }}>❄️ ✨ ⭐ ❄️ ✨ ⭐ ❄️</div>
        <div className="eyebrow">BIBLIOTECA DE CACHAÇAS ARTESANAIS</div>
        <h1><em>+300 Receitas de Cachaças Artesanais, Batidas Cremosas e Licores</em> <span>para o churrasco, a ceia e o Réveillon</span></h1>
        <picture style={{ display: "contents" }}>
          <source media={MOBILE_HERO_MEDIA} type="image/avif" srcSet={MOBILE_HERO_SOURCES} sizes="90vw" />
          <OptimizedImage sizes="(max-width: 520px) 90vw, 560px" className="hero-mockup" src="/Mockup Rústico da Biblioteca de Cachaças.webp" width="1254" height="1254" fetchPriority="high" decoding="async" alt="Capa da biblioteca digital de receitas artesanais" />
        </picture>
        <p className="lead"><strong>+300 receitas prontas para imprimir ou consultar no celular — para o churrasco, a ceia de Natal e o Réveillon.</strong> No Kit Festas (Premium), você ainda recebe <strong>200 videoaulas para acompanhar cada passo do preparo</strong> e <strong>5 bônus exclusivos</strong>.</p>
        <ul className="checks">
          <li>Cachaças artesanais com frutas e especiarias</li><li>Batidas cremosas de coco, morango e maracujá</li><li>Licores artesanais, como o de laranja com especiarias</li><li>Material digital para consultar no celular ou imprimir</li>
        </ul>
        
          <a className="cta" href={basicCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🥃 QUERO ACESSAR AGORA</a>
          <a className="cta cta-premium" href={premiumCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🎁 QUERO O KIT FESTAS POR R$29,90</a>
          <p className="social-proof">Sirva uma cachaça de frutas no churrasco, prepare uma batida cremosa para a ceia de Natal ou um licor para brindar no Réveillon.</p>
          <p className="purchase-assurance">🔒 Pagamento seguro pelo GGCheckout · 📱 Material 100% digital · ✓ Garantia de 7 dias</p>
          <div className="micro trust-micro">
            <span>📱 Digital no celular</span>
            <span>🍓 Receitas variadas</span>
            <span>🥃 Ideal para churrascos e encontros</span>
          </div>
      </section>

      <section className="dark-section preview" id="batidas" style={{ borderTop: "3px solid #c9a227", borderBottom: "3px solid #c9a227" }}>
        <XmasGarland />
        <div className="section-kicker">POR DENTRO DA BIBLIOTECA</div>
        <h2>Comece pelas cachaças artesanais com frutas</h2>
        <a className="text-link" href="#oferta">Ver os planos</a>
        <div className="marquee carousel-cachacas"><div className="marquee-track">{[...Array(2)].flatMap((_,set)=>["carrossel-novo-1.webp","carrossel-novo-2.webp","carrossel-novo-3.webp","carrossel-novo-4.webp","carrossel-novo-5.webp","carrossel-novo-6.webp","carrossel-novo-7.webp"].map((photo,i)=><OptimizedImage key={"r"+set+i} sizes="(max-width: 520px) 190px, 260px" src={IMG+photo} alt={"Cachaça artesanal — foto "+(i+1)} loading="lazy" decoding="async" />))}</div></div>
        <h2>Uma prévia do material</h2>
        <div className="marquee marquee-reverse preview-large"><div className="marquee-track">{[...Array(2)].flatMap((_,set)=>["previa-set23-6-800.webp","previa-set23-8-800.webp","previa-set23-10-800.webp","previa-set23-3-800.webp","previa-set23-5-800.webp","previa-set23-7-800.webp"].map((x,i)=><OptimizedImage key={"p"+set+i} sizes="(max-width: 520px) 210px, 280px" src={IMG+x} alt={"Prévia "+(i+1)} loading="lazy" decoding="async" />))}</div></div>
        <a className="cta" href={basicCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>QUERO AS +300 RECEITAS POR R$14,90</a>
      </section>

      <section className="how section" style={{ background: "linear-gradient(180deg,#fdf6e3,#f3ead2)", borderTop: "3px solid #c9a227", borderBottom: "3px solid #c9a227" }}>
        <XmasDivider />
        <div className="section-kicker">O QUE VOCÊ VAI PREPARAR</div><h2>Cachaças artesanais, batidas cremosas e licores</h2>
        <div className="steps">
          {[
            ["Poção Tropical de Maracujá Artesanal-1.webp","Cachaças com frutas","Combinações com kiwi, morango, maracujá e outras frutas."],
            ["Bebida Rústica de Kiwi Fresco-2.webp","Batidas cremosas","Cachaça com coco, frutas e combinações cheias de cremosidade."],
            ["Licor de laranja com especiarias rústicas-4.webp","Licores com cachaça","Sabores doces e artesanais para servir em diferentes ocasiões."],
            ["Caipirinha Tropical com Limão e Hortelã-3.webp","Caipirinhas de cachaça","Do limão tradicional às versões com frutas variadas."],
            ["Garrafa de Infusão Frutada com Especiarias-5.webp","Infusões artesanais","Frutas e especiarias para explorar novos aromas e sabores."],
            ["Refresco Tropical Festivo com Maracujá-6.webp","Drinks diferentes","Receitas criativas com cachaça para surpreender em cada ocasião."]
          ].map(([photo,title,text])=><article key={title}><OptimizedImage sizes="150px" className="step-photo" src={"/"+encodeURIComponent(photo)} alt={title} width="320" height="320" loading="lazy" decoding="async" /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
        <a className="cta" style={{ marginTop: 28 }} href={basicCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🥃 QUERO AS +300 RECEITAS POR R$14,90</a>
      </section>

      <section className="festas section" style={{ background: "linear-gradient(180deg,#fdf6e3,#f3ead2 55%,#eef3e4)", borderTop: "3px solid #c9a227", borderBottom: "3px solid #c9a227" }}>
        <XmasGarland />
        <div className="section-kicker">PARA AS FESTAS DE FIM DE ANO</div>
        <h2>Um drink certo para cada momento das festas</h2>
        <p>As mesmas +300 receitas, organizadas para você não perder tempo na hora de servir.</p>
        <div className="steps">
          <article style={{ background: "linear-gradient(180deg,#fff1d6,#ffe0ae)", border: "2px solid #d97b29", borderTop: "6px solid #d97b29", boxShadow: "0 10px 24px rgba(217,123,41,.18)" }}><h3 style={{ fontSize: 21 }}>🍖 No churrasco</h3><p>Cachaças com frutas e caipirinhas para servir geladas com os amigos.</p></article>
          <article style={{ background: "linear-gradient(180deg,#ffe9e9,#ffd2d2)", border: "2px solid #a4161a", borderTop: "6px solid #a4161a", boxShadow: "0 10px 24px rgba(164,22,26,.18)" }}><h3 style={{ fontSize: 21 }}>🎄 Na ceia de Natal</h3><p>Batidas cremosas de coco, morango e maracujá para a mesa da ceia.</p></article>
          <article style={{ background: "linear-gradient(180deg,#fffbe6,#ffef9e)", border: "2px solid #c9a227", borderTop: "6px solid #c9a227", boxShadow: "0 10px 24px rgba(201,162,39,.25)" }}><h3 style={{ fontSize: 21 }}>🥂 No Réveillon</h3><p>Licores artesanais e drinks diferentes para o brinde da virada.</p></article>
        </div>
        <article className="sample-recipe">
          <div className="section-kicker">AMOSTRA GRÁTIS — RECEITA DO MATERIAL</div>
          <h3>Batida cremosa de coco</h3>
          <p><strong>Ingredientes:</strong> 1 lata de leite condensado, 1 medida da lata de cachaça, 1 vidro de leite de coco (200 ml) e gelo a gosto.</p>
          <p><strong>Modo de preparo:</strong> bata tudo no liquidificador por 1 minuto, até ficar cremoso. Sirva gelado, em copos pequenos.</p>
          <p>As medidas são exatas — é só seguir e servir gelado. No material completo você encontra as variações com morango, maracujá e as outras 299 receitas.</p>
        </article>
        <a className="cta" href={basicCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🥃 QUERO AS +300 RECEITAS POR R$14,90</a>
      </section>

      <section className="preview section" aria-label="Receitas com frutas variadas">
        <XmasDivider />
        <div className="section-kicker" style={{ textAlign: "center" }}>PARA A CEIA E O RÉVEILLON</div>
        <h2 style={{ textAlign: "center" }}>Frutas da estação para a mesa de festas</h2>
        <div className="marquee marquee-reverse preview-large" aria-label="Demonstração de receitas com frutas variadas">
          <div className="marquee-track">
            {[0, 1].flatMap(set => ([
              ["banana-canela", "Banana com Canela"],
              ["cambuci", "Cambuci"],
              ["uvaia", "Uvaia"],
              ["grumixama", "Grumixama"],
              ["araca-boi", "Araçá-boi"],
              ["cambuca", "Cambucá"],
              ["bacuri", "Bacuri"],
              ["abiu", "Abiu"],
             ] as const).map(([file, name]) => <OptimizedImage key={set + file} src={IMG + "receita-frutas-" + file + ".webp"} alt={set === 0 ? "Receita de cachaça de " + name : ""} aria-hidden={set === 1 ? true : undefined} sizes="(max-width: 520px) 232px, 329px" loading="lazy" decoding="async" />))}
          </div>
        </div>
        <a className="cta" href={basicCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🥃 QUERO COMEÇAR AGORA — ACESSO IMEDIATO</a>
      </section>

      <section className="risk section"><XmasDivider /><div className="section-kicker">SIMPLES DE ACESSAR E DE PREPARAR</div><h2>Assista, escolha a receita e prepare do seu jeito</h2><p>Use o celular para consultar as receitas e videoaulas ou imprima suas favoritas para acompanhar ingredientes e preparo na cozinha.</p><a className="cta" href={premiumCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🎁 QUERO O KIT FESTAS POR R$29,90</a></section>

      <section className="testimonials section" style={{ borderTop: "3px solid #c9a227" }}>
        <XmasDivider />
        <div className="section-kicker">🎄 RESULTADOS COMPARTILHADOS ✨</div>
        <h2>Veja o que dizem sobre o material:</h2>
        <p>Confira os relatos de quem já recebeu a biblioteca de receitas — e já está preparando as festas.</p>
        <div className="testimonial-carousel">
          <div className="testimonial-track">
            {[3,5,2,4,1,3,5,2,4,1].map((n,i)=><article className="quote testimonial-image" key={i}>
              <OptimizedImage src={IMG + "depoimento-atual-" + n + "-600.webp"} alt={"Print de relato de cliente sobre as batidas de cachaças artesanais — depoimento " + n} loading="lazy" decoding="async" />
            </article>)}
          </div>
        </div>
        <p className="testimonial-note">Os prints acima são relatos de clientes que já receberam o material. Em breve, publicaremos aqui depoimentos com nome e cidade.</p>
        <a className="cta" href={basicCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>👉 QUERO RECEBER MEU ACESSO AGORA</a>
      </section>

      <section className="bonus dark-section bonus-luxe" id="bonus-premium" aria-labelledby="bonus-luxe-title" style={{ borderTop: "3px solid #c9a227", borderBottom: "3px solid #c9a227" }}>
        <XmasDivider />
        <div className="bonus-luxe__wrap">
          <header className="bonus-luxe__header">
            <div className="bonus-luxe__eyebrow"><span aria-hidden="true">✦</span> EXCLUSIVO DO KIT FESTAS — PLANO PREMIUM <span aria-hidden="true">✦</span></div>
            <h2 id="bonus-luxe-title">5 bônus para preparar, conservar e servir suas bebidas</h2>
            <p>Mais ideias, cuidados e técnicas para preparar tudo em casa.</p>
          </header>
          <div className="bonus-luxe__grid">
            {bonuses.map(([tag, img, title, desc], index) => (
              <article className="bonus-luxe__card" key={img}>
                <div className="bonus-luxe__visual">
                  <span className="bonus-luxe__number">{tag}</span>
                  <OptimizedImage src={IMG + img} alt={"Capa do " + title} sizes="(max-width: 680px) 112px, 220px" loading="lazy" decoding="async" />
                </div>
                <div className="bonus-luxe__body">
                  <h3><span aria-hidden="true">{["🛡️", "💰", "🍹", "🪵", "🧀"][index]}</span> {title}</h3>
                  <p>{desc}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="bonus-luxe__footer">
            <div className="bonus-luxe__footer-copy">
              <span className="bonus-luxe__gift" aria-hidden="true">🎁</span>
              <div><strong>Os 5 bônus já estão no Kit Festas</strong><span>Conteúdo extra para deixar seu kit mais completo.</span></div>
            </div>
            <a className="cta bonus-luxe__cta" href={premiumCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🎁 QUERO O KIT FESTAS POR R$29,90</a>
          </div>
        </div>
      </section>

      <section className="offer section offer-plans-refresh" id="oferta" style={{ background: "linear-gradient(180deg,#fdf6e3,#f7e8c8)", borderTop: "3px solid #c9a227", borderBottom: "3px solid #c9a227" }}>
        <XmasGarland />
        <div className="section-kicker">ESCOLHA SUA VERSÃO</div>
        <h2>Escolha o plano que combina com você</h2>
        <p className="offer-intro">Os dois planos incluem a mesma coleção de cachaças artesanais, batidas cremosas e licores. O Premium é o Kit Festas de Natal/Réveillon: a seleção para o churrasco, a ceia de Natal e o Réveillon, com 200 videoaulas e 5 bônus exclusivos.</p>
        <div className="plans" style={{ alignItems: "stretch" }}>
          <article className="plan featured" id="premium" aria-label="Plano Premium por R$29,90" style={{ border: "3px solid #c9a227", boxShadow: "0 18px 40px rgba(122,16,16,.15), 0 0 0 4px #fff8e1", display: "flex", flexDirection: "column" }}>
            <div className="badge">⭐ MAIS VANTAJOSO • KIT FESTAS DE NATAL/RÉVEILLON</div>
            <div style={{ alignSelf: "center", background: "#fff3c4", border: "1px solid #c9a227", borderRadius: 999, padding: "8px 16px", fontWeight: 800, color: "#7a1010", margin: "0 0 18px" }}>🎁 Presente ideal de Natal/Réveillon</div>
            <div className="hero-visual premium-plan-art">
              <OptimizedImage className="premium-plan-art__image" sizes="(max-width: 520px) calc(100vw - 72px), 500px" src={PREMIUM_ART} alt="Kit Premium de receitas artesanais com cinco bônus" loading="lazy" decoding="async"/>
            </div>
            <h3>PLANO PREMIUM — KIT FESTAS</h3>
            <p className="plan-subtitle">Kit Festas de Natal/Réveillon: +300 receitas, 200 videoaulas e 5 bônus exclusivos</p>
            <div className="plan-premium-benefit">🎁 5 BÔNUS EXCLUSIVOS INCLUSOS</div>
            <ul className="checks">
              <li><strong>Seleção para o churrasco, a ceia de Natal e o Réveillon</strong></li>
              <li><strong>Mais de 300 receitas</strong> de cachaças artesanais, batidas cremosas e licores</li>
              <li><strong>200 videoaulas</strong> passo a passo — 120 aulas a mais que o Básico</li>
              <li><strong>5 bônus exclusivos:</strong> higiene e conservação, precificação, drinks, madeiras e harmonização. <a className="plan-bonus-link" href="#bonus-premium">Ver todos os bônus</a></li>
              <li>Todo o conteúdo do Plano Básico</li>
              <li>Material 100% digital e garantia de 7 dias</li>
            </ul>
            <div className="price">R$29,90</div>
            <p className="purchase-assurance">Pagamento único · Acesso digital após confirmação · Garantia de 7 dias</p>
            <a className="cta plan-choice-cta" style={{ marginTop: "auto" }} href={premiumCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🎁 QUERO O KIT FESTAS POR R$29,90</a>
          </article>
          <article className="plan simple" id="basico" aria-label="Plano Básico por R$14,90" style={{ display: "flex", flexDirection: "column" }}>
            <h3>PLANO BÁSICO</h3>
            <p className="plan-subtitle">+300 receitas e 80 videoaulas passo a passo</p>
            <ul className="checks">
              <li><strong>Mais de 300 receitas</strong> com ingredientes e modo de preparo</li>
              <li><strong>80 videoaulas</strong> passo a passo</li>
              <li>Cachaças artesanais, batidas cremosas e licores</li>
              <li>Receitas para acessar no celular ou imprimir</li>
              <li>Material 100% digital</li>
            </ul>
            <div className="price">R$14,90</div>
            <p className="purchase-assurance">Pagamento único · Acesso digital após confirmação · Garantia de 7 dias</p>
            <a className="cta plan-choice-cta" style={{ marginTop: "auto" }} href={basicCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🥃 QUERO O BÁSICO POR R$14,90</a>
          </article>
        </div>
      </section>




      <FAQ />
      <section className="final-cta" style={{ background: "linear-gradient(180deg,#14301f,#0f2417)", borderTop: "3px solid #c9a227" }}><XmasGarland /><h2>🎄 Qual vai ser a primeira receita na sua casa?</h2><p style={{ color: "#ffd76a", fontWeight: 700, margin: "0 auto 22px", maxWidth: 640 }}>✨ Natal • Réveillon • Churrasco — garanta o Kit Festas antes de 31/12 ✨</p><a className="cta" href={premiumCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout}>🎁 QUERO O KIT FESTAS POR R$29,90</a><small className="cta-note">Compra segura • Pagamento único • Pix ou cartão</small></section>
      <div aria-hidden="true" style={{ textAlign: "center", color: "#c9a227", fontSize: 16, letterSpacing: ".4em", padding: "10px 20px 0" }}>🎄 ✨ ⭐ 🎄 ✨ ⭐</div>
      <section className="legal section" id="termos" style={{ paddingTop: 26, paddingBottom: 26 }}>
        <h2>Termos de uso</h2>
        <p>Material digital para uso pessoal. O acesso é liberado após a confirmação do pagamento e a garantia é de 7 dias, conforme as condições da plataforma de pagamento.</p>
      </section>
      <section className="legal section" id="privacidade" style={{ paddingTop: 26, paddingBottom: 26 }}>
        <h2>Política de privacidade</h2>
        <p>Seus dados são usados apenas para processar a compra e liberar o acesso ao material.</p>
      </section>
      <footer style={{ borderTop: "3px solid #c9a227" }}>
        <div className="footer-support">
          <strong>Suporte</strong>
          <p>E-mail de suporte: [a preencher pelo dono]</p>
          <p>CNPJ: [a preencher]</p>
          <p><a href="#termos">Termos de uso</a> · <a href="#privacidade">Política de privacidade</a></p>
        </div>
        <p style={{ color: "#ffd76a", fontWeight: 700 }}>🎄 ✨ Boas festas! ✨ 🎄</p>
        © 2026 — Receitas de Cachaças Artesanais, Batidas Cremosas e Licores<br/><small>Material digital educacional destinado a maiores de 18 anos. Aprecie com moderação.</small>
      </footer>

      <a className="fixed-buy-bar" href={premiumCheckout} onClickCapture={prepareCheckout} onAuxClickCapture={prepareCheckout} aria-label="Comprar o Kit Festas Premium por R$29,90">
        <span className="fixed-buy-label">🎁 QUERO O KIT FESTAS — R$29,90</span>
        <small>Pagamento único • Pix ou cartão</small>
      </a>
    </>
  );
});

function FAQ() {
  const items = [
    ["Preciso ter experiência para acompanhar?","Não. As receitas e as videoaulas passo a passo ajudam você a acompanhar o preparo, mesmo começando do zero."],
    ["Quais sabores vou encontrar?","Nos dois planos você encontra cachaças artesanais com frutas, batidas cremosas como as de coco e maracujá e licores como o de laranja com especiarias."],
    ["Qual a diferença entre Básico e Premium?","O Básico de R$14,90 inclui mais de 300 receitas e 80 videoaulas passo a passo. O Premium — Kit Festas de Natal/Réveillon — de R$29,90 inclui as mesmas receitas, 200 videoaulas no total e cinco bônus exclusivos. Ambos são digitais e têm pagamento único."],
    ["Vou receber garrafas ou um livro físico?","Não. O produto é 100% digital."],
    ["Como recebo o material?","Após a confirmação do pagamento, o GGCheckout envia o link de acesso para o e-mail usado na compra. Com esse link você entra na área de membros (/membros) e consulta as receitas e videoaulas no celular ou no computador."],
    ["Não recebi o acesso. O que faço?","Confira a caixa de spam do e-mail usado na compra. Se não encontrar o e-mail com o link de acesso, fale com o suporte — os dados de contato estão no rodapé desta página — informando o e-mail usado na compra."],
    ["Funciona no celular?","Sim. Você pode consultar as receitas e assistir às videoaulas pelo celular. As receitas também podem ser impressas."],
    ["Tem garantia?","Sim. Você tem 7 dias para conhecer o material. Para solicitar o reembolso dentro do prazo, faça a solicitação pela plataforma GGCheckout, onde a compra foi feita, usando o e-mail da compra."]
  ];
  return (
    <section className="faq section">
      <XmasDivider />
      <div className="section-kicker">DÚVIDAS FREQUENTES</div>
      <h2>Perguntas frequentes</h2>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}<span>+</span></summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
