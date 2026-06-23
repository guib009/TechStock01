const URL_BASE = "https://localhost:7084/api/Produto";
//lista  normal
export async function obterProdutos(): Promise<any[]> {
  const resposta = await fetch(URL_BASE, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!resposta.ok) {
    throw new Error("Erro ao carregar produtos do banco.");
  }
  return await resposta.json();
}


//lista id
export async function obterProdutoPorId(id: string | number): Promise<any> {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!resposta.ok) {
    throw new Error("Produto não encontrado no banco de dados.");
  }
  return await resposta.json();
}