using TechStock02.Domains;
using TechStock02.DTOs.ProdutoDTO;

namespace TechStock02.Applications.Conversions
{
    public class ProdutoParaDto
    {
        public static LerProdutoDTO ConverterParaDto(Produto produto)
        {
            LerProdutoDTO produtoDto = new LerProdutoDTO
            {
                ProdutoId = produto.ProdutoId,
                Nome = produto.Nome,
                Descricao = produto.Descricao,
                DataCriacao = (produto.DataCriacao).ToString(),
                imagemUrl = $"Produto/{produto.ProdutoId}/img",
                Preco = produto.Preco,
                Quantidade = produto.Quantidade
            };

            return produtoDto;
        }
        //Converte a 
    }
}
    
