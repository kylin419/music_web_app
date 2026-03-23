using Volo.Abp.Modularity;

namespace ConcertApi;

public abstract class ConcertApiApplicationTestBase<TStartupModule> : ConcertApiTestBase<TStartupModule>
    where TStartupModule : IAbpModule
{

}
