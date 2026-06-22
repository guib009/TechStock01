using TechStock02.Contexts;
using TechStock02.Domains;

namespace TechStock02.Repositories
{
    public class TipoUsuarioRepository
    {
        private readonly TechStock01Context _context;
        public TipoUsuarioRepository(TechStock01Context context)
        {
            _context = context;
        }

        public List<TipoUsuario> Listar()
        {
            return _context.TipoUsuario.OrderBy(t => t.NomeTipo).ToList();
        }

        public TipoUsuario ObterPorId(int id)
        {
            return _context.TipoUsuario.Find(id);
        }

    }
}
