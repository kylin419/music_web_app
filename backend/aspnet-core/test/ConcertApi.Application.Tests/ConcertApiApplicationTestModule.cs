using Volo.Abp.Modularity;

namespace ConcertApi;

[DependsOn(
    typeof(ConcertApiApplicationModule),
    typeof(ConcertApiDomainTestModule)
)]
public class ConcertApiApplicationTestModule : AbpModule
{

}
