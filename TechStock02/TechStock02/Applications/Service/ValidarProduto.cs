using TechStock02.Exceptions;

namespace TechStock02.Applications.Service
{
    public class ValidarProduto
    {

        public static void ValidarNome(string nome)
        {
            if (string.IsNullOrEmpty(nome))
            {
                throw new DomainException("O Nome não pode ser vazio");
            }
        }

        public static void ValidarPreco(decimal preco)
        {
            if (preco <= 0)
            {
                throw new DomainException("Digite um valor existente");
            }
        }
    }
}
