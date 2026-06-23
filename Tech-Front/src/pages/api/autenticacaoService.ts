export async function login(email: string, senha: string): Promise<string> {

const URL_BACKEND = "https://localhost:7084/api/Autenticacao";
  const resposta = await fetch(URL_BACKEND, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, senha }),
  });

  if (!resposta.ok) {
    const erroTexto = await resposta.text();
    throw new Error(erroTexto || "E-mail ou senha incorretos.");
  }

 
  const dados = await resposta.json(); 


  return dados.token; 
}