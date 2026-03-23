using Volo.Abp.Modularity;
using Microsoft.Extensions.DependencyInjection;

namespace ConcertApi;

[DependsOn(
    typeof(ConcertApiApplicationContractsModule)
)]
public class ConcertApiApplicationModule : AbpModule
{
    public override void ConfigureServices(ServiceConfigurationContext context)
    {
    }
}