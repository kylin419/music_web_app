using Volo.Abp.Modularity;

namespace ConcertApi;

/* Inherit from this class for your domain layer tests. */
public abstract class ConcertApiDomainTestBase<TStartupModule> : ConcertApiTestBase<TStartupModule>
    where TStartupModule : IAbpModule
{

}
