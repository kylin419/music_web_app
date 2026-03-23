using Volo.Abp.Modularity;

namespace ConcertApi;

[DependsOn(
    typeof(ConcertApiApplicationContractsModule)
)]
public class ConcertApiHttpApiModule : AbpModule
{
}