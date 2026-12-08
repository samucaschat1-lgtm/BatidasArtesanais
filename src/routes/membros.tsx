import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/membros")({
  head: () => ({
    meta: [
      { title: "Área de Membros | Batidas Artesanais" },
      {
        name: "description",
        content: "Área de membros da Biblioteca de Cachaças Artesanais: +300 receitas, videoaulas e 5 bônus exclusivos.",
      },
    ],
  }),
  component: MembersArea,
});

const recipes = [
  { id: 1, title: "Cachaça de maracujá", category: "Cachaças com frutas", tag: "BÁSICO", desc: "Receita passo a passo com medidas exatas." },
  { id: 2, title: "Cachaça de kiwi", category: "Cachaças com frutas", tag: "BÁSICO", desc: "Receita passo a passo com medidas exatas." },
  { id: 3, title: "Cachaça de morango", category: "Cachaças com frutas", tag: "BÁSICO", desc: "Receita passo a passo com medidas exatas." },
  { id: 4, title: "Batida cremosa de coco", category: "Batidas cremosas", tag: "BÁSICO", desc: "A batida mais pedida: cremosa, gelada e fácil." },
  { id: 5, title: "Batida cremosa de maracujá", category: "Batidas cremosas", tag: "BÁSICO", desc: "Receita passo a passo com medidas exatas." },
  { id: 6, title: "Batida cremosa de morango", category: "Batidas cremosas", tag: "BÁSICO", desc: "Receita passo a passo com medidas exatas." },
  { id: 7, title: "Licor de laranja com especiarias", category: "Licores", tag: "BÁSICO", desc: "Licor artesanal para servir e presentear." },
  { id: 8, title: "Licor cremoso de coco", category: "Licores", tag: "PREMIUM", desc: "Receita + videoaula passo a passo." },
  { id: 9, title: "Caipirinha tradicional de limão", category: "Caipirinhas", tag: "BÁSICO", desc: "O clássico, com o ponto certo do limão." },
  { id: 10, title: "Caipirinha tropical com hortelã", category: "Caipirinhas", tag: "BÁSICO", desc: "Receita passo a passo com medidas exatas." },
  { id: 11, title: "Infusão frutada com especiarias", category: "Infusões", tag: "PREMIUM", desc: "Receita + videoaula passo a passo." },
  { id: 12, title: "Drink festivo de maracujá", category: "Drinks", tag: "PREMIUM", desc: "Receita + videoaula passo a passo." },
];

const categories = ["Todas", "Cachaças com frutas", "Batidas cremosas", "Licores", "Caipirinhas", "Infusões", "Drinks"];

const bonuses = [
  "Manual de Higiene e de Conservação",
  "Guia de Precificação e Apresentação Profissional",
  "50 Drinks e Coquetéis",
  "Guia de Madeiras e Sabores",
  "Guia de Harmonização",
];

function MembersArea() {
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim();
    return recipes.filter((recipe) => {
      const matchesCategory = activeCategory === "Todas" || recipe.category === activeCategory;
      const matchesSearch = !term || recipe.title.toLowerCase().includes(term) || recipe.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="members-page">
      <header className="members-header">
        <button className="members-menu" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Abrir menu">☰</button>
        <a className="members-brand" href="/membros">
          <span className="members-brand-mark">🥃</span>
          <span><b>BATIDAS</b> ARTESANAIS</span>
        </a>
        <div className="members-header-search">
          <span>⌕</span>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar receitas..." />
        </div>
        <div className="members-user">
          <div className="members-avatar">🥃</div>
          <div><strong>Minha conta</strong><small>Membro ativo</small></div>
          <span>⌄</span>
        </div>
      </header>

      <div aria-hidden="true" style={{ textAlign: "center", background: "linear-gradient(90deg,#6d0f0f,#a4161a 50%,#6d0f0f)", color: "#fff8e1", borderBottom: "3px solid #c9a227", padding: "10px 16px", fontWeight: 800, fontSize: 14 }}>
        🎄 Boas festas! ✨ Kit Festas de Natal/Réveillon
      </div>
      <div className={`members-shell ${sidebarOpen ? "sidebar-open" : ""}`}>
        <aside className="members-sidebar">
          <nav>
            <a className="active" href="#inicio">⌂ <span>Início</span></a>
            <a href="#receitas">▦ <span>Todas as receitas</span></a>
            <a href="#bonus">🎁 <span>Meus bônus</span></a>
            <a href="/">🥃 <span>Página de vendas</span></a>
          </nav>
          <div className="members-sidebar-title">CATEGORIAS</div>
          {categories.slice(1).map((category) => (
            <button key={category} className={activeCategory === category ? "category-active" : ""} onClick={() => { setActiveCategory(category); setSidebarOpen(false); }}>
              <span>•</span>{category}
            </button>
          ))}
          <div className="members-help">
            <strong>Precisa de ajuda?</strong>
            <p>Seu acesso foi liberado após a confirmação do pagamento. O link de acesso chega no e-mail da compra.</p>
            <a href="/">Voltar para a página de vendas →</a>
          </div>
        </aside>

        <section className="members-content" id="inicio">
          <div className="members-welcome">
            <div>
              <span className="members-kicker">🎄 BIBLIOTECA DIGITAL — KIT FESTAS ✨</span>
              <h1>Olá, bem-vindo à sua área de membros! 🥃</h1>
              <p>Explore as +300 receitas de cachaças artesanais, batidas cremosas e licores, com videoaulas passo a passo. Consulte no celular ou imprima suas favoritas.</p>
              <p><strong>Acesso liberado após a confirmação do pagamento — o link chega no e-mail da compra.</strong></p>
            </div>
            <div className="members-counter"><strong>+300</strong><span>receitas disponíveis</span></div>
          </div>

          <div className="members-toolbar" id="receitas">
            <div>
              <h2>Explore as receitas</h2>
              <p>{filtered.length} receitas encontradas · 80 videoaulas no Básico · 200 videoaulas no Premium</p>
            </div>
            <div className="members-categories">
              {categories.map((category) => (
                <button key={category} className={activeCategory === category ? "active" : ""} onClick={() => setActiveCategory(category)}>{category}</button>
              ))}
            </div>
          </div>

          <div className="members-grid">
            {filtered.map((recipe) => (
              <article className="member-project-card" key={recipe.id}>
                <div className="member-project-info">
                  <small>{recipe.category}</small>
                  <h3>{recipe.title}</h3>
                  <p>{recipe.desc}</p>
                  <span>{recipe.tag}</span>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="members-empty">
              <strong>Não encontramos receitas</strong>
              <p>Tente outra busca ou selecione uma categoria diferente.</p>
            </div>
          )}

          <div className="members-toolbar" id="bonus">
            <div>
              <h2>Meus bônus — exclusivos do Premium</h2>
              <p>Os 5 bônus acompanham o Plano Premium.</p>
            </div>
          </div>
          <div className="members-grid">
            {bonuses.map((bonus) => (
              <article className="member-project-card" key={bonus}>
                <div className="member-project-info">
                  <small>BÔNUS PREMIUM</small>
                  <h3>{bonus}</h3>
                  <p>Material digital incluído no Plano Premium.</p>
                </div>
              </article>
            ))}
          </div>

          <footer className="members-footer">
            <span>© 2026 Batidas Artesanais — Receitas de Cachaças Artesanais, Batidas Cremosas e Licores</span>
            <div><a href="/">Voltar para a página de vendas</a><a href="/#termos">Termos</a><a href="/#privacidade">Privacidade</a></div>
          </footer>
        </section>
      </div>
    </main>
  );
}
