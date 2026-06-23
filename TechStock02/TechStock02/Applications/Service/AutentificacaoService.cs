using TechStock02.Domains;
using TechStock02.DTOs.AutenticacaoDTO;
using TechStock02.Exceptions;
using TechStock02.Interfaces;

namespace TechStock02.Applications.Service
{
    public class AutentificacaoService
    {
        private readonly IUsuarioRepository _repository;
        private readonly GerardorTokenJWT _jwt;

        public AutentificacaoService(IUsuarioRepository repository, GerardorTokenJWT jwt)
        {
            _repository = repository;
            _jwt = jwt;
        }

        private static bool VerificarSenha(string senhaDigitada, byte[] senhaHash)
        {
            byte[] hashDigitado = SenhaParaHash.ConverterSenhaHash(senhaDigitada);
            return hashDigitado.SequenceEqual(senhaHash);
        }

        public TokenDTO Login(string email, string senha)
        {
            Usuario usuario = _repository.ObterPorEmail(email);
            if (usuario == null)
                throw new DomainException("Usuario não encontrado!!!");

            if (!VerificarSenha(senha, usuario.Senha))
                throw new DomainException("Email ou senha não encontrado");

            string token = _jwt.GerarToken(usuario);

            TokenDTO NovoToken = new TokenDTO
            {
                Token = token,
                NomeTipoUsuario = usuario.Tipo.NomeTipo
            };

            return NovoToken;
        }
    }
}