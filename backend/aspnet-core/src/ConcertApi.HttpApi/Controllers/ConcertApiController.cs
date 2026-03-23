using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using ConcertApi.Concerts;

namespace ConcertApi.Controllers;


[ApiController]
[Route("api/concerts")]
public class ConcertController : Controller
{
    private readonly ConcertAppService _service;

    public ConcertController(ConcertAppService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> Get([FromQuery] string keyword)
    {
        var result = await _service.GetListAsync(keyword);
        return Ok(result);
    }
}