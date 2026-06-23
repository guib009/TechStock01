using TechStock02.Contexts;
using TechStock02.Domains;
using TechStock02.Interfaces;

namespace TechStock01.Repositories
{
    public class TipoUsuarioRepository : ITipoUsuarioRepository
    {
        private readonly TechStock01Context _context;
        public TipoUsuarioRepository(TechStock01Context context)
        {
            _context = context;
        }
        //Dps de uns 15 minutos percebi que tava mostrar ONDE o tipo do usuario ia estar

        public List<TipoUsuario> List()
        {
            throw new NotImplementedException();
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