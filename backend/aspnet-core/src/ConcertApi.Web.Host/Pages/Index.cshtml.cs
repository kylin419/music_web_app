using System.Threading.Tasks;
using Microsoft.AspNetCore.Authentication;

namespace ConcertApi.Web.Pages;

public class IndexModel : ConcertApiPageModel
{
    public void OnGet()
    {

    }

    public async Task OnPostLoginAsync()
    {
        await HttpContext.ChallengeAsync("oidc");
    }
}
