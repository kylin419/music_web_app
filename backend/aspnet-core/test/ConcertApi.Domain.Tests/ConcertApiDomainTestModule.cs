using Volo.Abp.Modularity;

namespace ConcertApi;

[DependsOn(
    typeof(ConcertApiDomainModule),
    typeof(ConcertApiTestBaseModule)
)]
public class ConcertApiDomainTestModule : AbpModule
{

}
