import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import style from "./produtos.module.css";
import { obterProdutos } from "@/pages/api/produtoService"; // Importando o serviço real

export default function ListaProdutos() {
  const router = useRouter();
  const [produtos, setProdutos] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);

  // Executa assim que a tela abre
  useEffect(() => {
    async function buscarDados() {
      try {
        const dadosDoBanco = await obterProdutos();
        setProdutos(dadosDoBanco);
      } catch (error) {
        console.error("Erro ao buscar produtos:", error);
      } finally {
        setCarregando(false);
      }
    }

    buscarDados();
  }, []);

  // Lista de emojis aleatórios para ilustrar os cards já que a imagem do banco está em bytes (0x)
  const emojis = ["📦", "💻", "🖱️", "⌨️", "🖥️", "🎧", "📷"];

  return (
    <div className={style.container_produtos}>
      
      {/* Sidebar */}
      <aside className={style.sidebar}>
        <div className={style.logo_container}>
          <h1 className={style.logo_titulo}>Tech<span className={style.verde}>Stock</span></h1>
        </div>
        <nav className={style.navegacao}>
          <a href="/home" className={style.nav_link}>📦 Dashboard</a>
          <a href="/produtos" className={`${style.nav_link} ${style.ativo}`}>🛍️ Produtos</a>
        </nav>
      </aside>

      {/* Conteúdo */}
      <main className={style.conteudo}>
        <header className={style.topo}>
          <h2>Produtos em Estoque</h2>
        </header>

        {carregando ? (
          <p>Buscando dados no SQL Server...</p>
        ) : produtos.length === 0 ? (
          <p>Nenhum produto encontrado no banco.</p>
        ) : (
          <div className={style.grid_cards}>
            {produtos.map((produto, index) => (
              <div 
                key={produto.produtoId}
                className={style.card_produto}
                onClick={() => router.push(`/produtos/${produto.produtoId}`)}
              >
                <div className={style.imagem_placeholder}>
                  {emojis[index % emojis.length]} {/* Alterna os emojis bonitinho */}
                </div>
                <div className={style.info_card}>
                  <h3>{produto.nome}</h3>
                  <p className={style.preco}>R$ {Number(produto.preco).toFixed(2)}</p>
                  <p className={style.quantidade}>Estoque: <strong>{produto.quantidade} un</strong></p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

    </div>
  );
}