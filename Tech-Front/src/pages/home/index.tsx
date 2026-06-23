import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import secureLocalStorage from "react-secure-storage";
import style from "./home.module.css";

export default function Principal() {
  const router = useRouter();
  const [nomeUsuario, setNomeUsuario] = useState("Usuário(a)"); //troca o nomezinho la em cima

  
  useEffect(() => {
    const token = secureLocalStorage.getItem("Token");
    if (!token) {
      router.push("/");
    }
   
  }, [router]);

  function fazerLogout() {
    secureLocalStorage.removeItem("Token");
    router.push("/");
  }

  return (
    <div className={style.dashboard_container}>
      
   
      <aside className={style.sidebar}>
        <div className={style.logo_container}>
          <h1 className={style.logo_titulo}>
            Tech<span className={style.verde}>Stock</span>
          </h1>
        </div>

       <nav className={style.navegacao}>
  <a href="#" className={`${style.nav_link} ${style.ativo}`}>
    📦 Dashboard & Estoque
  </a>

  {/* Botão limpo, sem estilos inline */}
  <button 
    onClick={() => router.push("/produtos")} 
    className={`${style.nav_link} ${style.nav_btn}`}
  >
    🛍️ Produtos
  </button>
  
  <a href="#" className={style.nav_link}>
    👥 Usuários
  </a>
  
  <a href="#" className={style.nav_link}>
    ⚙️ Configurações
  </a>
</nav>
        
        <div className={style.sidebar_banner}>
          <img src="/logoHome.png" alt="TechStock Mini Banner" className={style.mini_banner} />
        </div>

        <button onClick={fazerLogout} className={style.btn_sair}>
          🚪 Sair do Sistema
        </button>
      </aside>

      
      <main className={style.conteudo_principal}>
        <header className={style.topo_conteudo}>
          <h2>Painel Geral</h2>
          <div className={style.perfil_usuario}>
            <span>Bem-vindo, <strong>{nomeUsuario}</strong></span>
            <div className={style.avatar}>💻</div>
          </div>
        </header>

        <section className={style.cards_resumo}>
          <div className={style.card}>
            <h3>Total de Produtos</h3>
            <p className={style.card_numero}>0</p>
          </div>
          <div className={style.card}>
            <h3>Baixo Estoque</h3>
            <p className={`${style.card_numero} ${style.alerta}`}>0</p>
          </div>
          <div className={style.card}>
            <h3>Última Atualização</h3>
            <p className={style.card_texto}>Hoje, agora mesmo</p>
          </div>
        </section>

        
        <section className={style.container_tabela}>
          <div className={style.tabela_vazia}>
            <p>Pronto para listar o estoque do banco `TechStock01`!</p>
            <span className={style.sub_texto}>Os produtos aparecerão aqui assim que integrarmos a rota GET da API.</span>
          </div>
        </section>
      </main>

    </div>
  );
}