using Microsoft.EntityFrameworkCore;
using TechStock02.Applications.Conversions;
using TechStock02.Contexts;
using TechStock02.Domains;
using TechStock02.Interfaces;

namespace TechStock02.Repositories
{

    public class UsuarioRepository : IUsuarioRepository
    {
        private readonly TechStock01Context _context;
        public UsuarioRepository(TechStock01Context context)
        {
            _context = context;
        }

        public List<Usuario> Listar()
        {
            return _context.Usuario.Include(u => u.Tipo).OrderBy(u => u.Nome).ToList();
        }

        public Usuario ObterPorId(int id)
        {
            return _context.Usuario.Include(u => u.Tipo).FirstOrDefault(u => u.UsuarioId == id);
        }

        public Usuario ObterPorEmail(string email)
        {
            return _context.Usuario.Include(u => u.Tipo).FirstOrDefault(u => u.Email == email);
        }

        public bool IdExiste(int id)
        {
            return _context.TipoUsuario.Any(t => t.TipoId == id);
        }

        public void Adicionar(Usuario usuario)
        {
            Usuario usuarioAdicionado = new Usuario
            {
                Nome = usuario.Nome,
                Email = usuario.Email,
                DataNascimento = usuario.DataNascimento,
                Senha = usuario.Senha,
                TipoId = usuario.TipoId,
            };
            _context.Add(usuarioAdicionado);
            _context.SaveChanges();
        }

        public void Atualizar(int id, Usuario usuario)
        {
            Usuario usuarioBanco = _context.Usuario.Find(id);
            usuarioBanco.Nome = usuario.Nome;
            usuarioBanco.Email = usuario.Email;
            usuarioBanco.Senha = usuario.Senha;
            usuarioBanco.DataNascimento = usuario.DataNascimento;
            usuarioBanco.TipoId = usuario.TipoId;

            _context.Update(usuarioBanco);
            _context.SaveChanges();
        }

        public void AtualizarSenha(int id, string senha)
        {
            Usuario usuarioBanco = _context.Usuario.Find(id);
            usuarioBanco.Senha = ConverterSenha.ConverterSenhaHash(senha);

            _context.Update(usuarioBanco);
            _context.SaveChanges();
        }

        public void DeletarUsuario(int id)
        {
            Usuario usuarioApagado = _context.Usuario.Find(id);

            _context.Remove(usuarioApagado);
            _context.SaveChanges();
        }
    }
}

