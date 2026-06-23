import style from "./login.module.css";
import React, { useState } from 'react';
import { login } from "../api/autenticacaoService";
import { useRouter } from "next/router";
import { toast, ToastContainer } from "react-toastify"; // Importamos o ToastContainer
import "react-toastify/dist/ReactToastify.css"; // Importamos o CSS padrão do toastify
import secureLocalStorage from "react-secure-storage";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const router = useRouter();
  const notificacao = (msg: string) => toast.success(msg);
  const erro = (msg: string) => toast.error(msg);

  async function autenticar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      const token = await login(email, senha);
      
      if (token) {
        secureLocalStorage.setItem("Token", token);
        notificacao("Login realizado com sucesso!");
        
       setTimeout(() => {
  router.push("/home"); 
}, 2000);
      }
} catch (error: any) { //o certo certo mesmo era pra pegar por resposta, mas vou deixar any
  erro("E-mail ou senha incorretos. Tente novamente!");
}
  }

  return (
    <main className={style.pagina_principal}>
      <ToastContainer position="top-right" autoClose={3000} /> 

      <div className={style.split_container}>
        
        <div className={style.lado_esquerdo}>
          <div className={style.card_login}>
            
            <div className={style.container_logo}>
              <h1 className={style.logo_titulo}>Tech<span className={style.verde}>Stock</span></h1>
              <p className={style.subtitulo}>Entre com suas credenciais para acessar o estoque</p>
            </div>

            <div className={style.container_campos}>
              <form className={style.formulario} onSubmit={autenticar}>
                <div className={style.grupo_input}>
                  <label htmlFor="email">E-mail</label>
                  <input 
                    type="email" 
                    id="email" 
                    placeholder="seu.usuario@techstock.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className={style.grupo_input}>
                  <label htmlFor="senha">Senha</label>
                  <input 
                    type="password" 
                    id="senha" 
                    placeholder="••••••••" 
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className={style.btn_entrar}>
                  Entrar no Sistema
                </button>
              </form>
            </div>

          </div>
        </div>

        <div className={style.lado_direito}>
          <img 
            src="/logoHome.png" 
            alt="TechStock Login Banner" 
            className={style.imagem_banner} 
          />
        </div>

      </div>
    </main>
  );
}