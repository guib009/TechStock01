using TechStock02.Domains;

namespace TechStock02.Interfaces
{
    public interface ITipoUsuarioRepository
    {
        List<TipoUsuario> List();
        TipoUsuario ObterPorId(int id);

        public interface ITipoUsuarioRepository
        {
            public List<TipoUsuario> Listar();
            public TipoUsuario ObterPorId(int id);
        }
    }
}
