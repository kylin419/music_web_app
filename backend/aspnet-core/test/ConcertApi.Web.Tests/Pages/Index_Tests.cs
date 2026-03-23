using System.Threading.Tasks;
using Shouldly;
using Xunit;

namespace ConcertApi.Pages;

public class Index_Tests : ConcertApiWebTestBase
{
    [Fact]
    public async Task Welcome_Page()
    {
        var response = await GetResponseAsStringAsync("/");
        response.ShouldNotBeNull();
    }
}
