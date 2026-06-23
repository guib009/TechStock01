using TechStock02.Domains;
using TechStock02.DTOs.TipoUsuarioDTO;
using TechStock02.Exceptions;
using TechStock02.Interfaces;

namespace TechStock02.Applications.Service
{
    public class TipoUsuarioService
    {
        private readonly ITipoUsuarioRepository _repository;
        public TipoUsuarioService(ITipoUsuarioRepository repository)
        {
            _repository = repository;
        }

        public List<LerTipoUsuarioDTO> Listar()
        {
            List<TipoUsuario> tipoUsuarios = _repository.List();
            if (tipoUsuarios == null)
                throw new DomainException("Nenhum tipo de usuario encontrado!!!");

            List<LerTipoUsuarioDTO> tipoDto = tipoUsuarios.Select(tipo => new LerTipoUsuarioDTO 
            {
                TipoId = tipo.TipoId,
                NomeTipo = tipo.NomeTipo,
            }).ToList();

            return tipoDto;
        }

        public LerTipoUsuarioDTO ObterPorId(int id)
        {
            TipoUsuario tipoUsuario = _repository.ObterPorId(id);
            if (tipoUsuario == null)
                throw new DomainException("Nenhum Usuário Encontrado");

            LerTipoUsuarioDTO tipoDto = new LerTipoUsuarioDTO
            {
                TipoId = tipoUsuario.TipoId,
                NomeTipo = tipoUsuario.NomeTipo,
            };

            return tipoDto;
        }
    }
}