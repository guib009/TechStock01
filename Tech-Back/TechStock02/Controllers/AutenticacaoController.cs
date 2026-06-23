using Microsoft.AspNetCore.Mvc;
using TechStock02.Applications.Service;
using TechStock02.DTOs.AutenticacaoDTO;

namespace TechStock02.Controllers
{


    [Route("api/[controller]")]
    [ApiController]
    public class AutenticacaoController : ControllerBase
    {
        private readonly AutentificacaoService _service;
        public AutenticacaoController(AutentificacaoService service)
        {
            _service = service;
        }

        [HttpPost]
        public IActionResult Login(LoginDTO loginDto)
        {
            try
            {
                return Ok(_service.Login(loginDto.Email, loginDto.Senha));
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}