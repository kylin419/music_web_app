using Microsoft.AspNetCore.Mvc;
using ConcertApi.Concerts;
using System.Threading.Tasks;
using System.Linq;

namespace ConcertApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ConcertController : ControllerBase
{
    private readonly ConcertAppService _service;

    public ConcertController(ConcertAppService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> Get(string keyword = "")
    {
        var result = await _service.GetListAsync(keyword);
        return Ok(result);
    }

  [HttpGet("{id}")]
public async Task<IActionResult> GetById(string id)
{
    var list = await _service.GetListAsync();

    var concert = list.FirstOrDefault(x => x.Id == id);

    if (concert == null)
        return NotFound();

    return Ok(concert);
}
}