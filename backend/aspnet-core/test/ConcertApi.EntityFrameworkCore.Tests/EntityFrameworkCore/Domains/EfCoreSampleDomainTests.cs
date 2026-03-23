using ConcertApi.Samples;
using Xunit;

namespace ConcertApi.EntityFrameworkCore.Domains;

[Collection(ConcertApiTestConsts.CollectionDefinitionName)]
public class EfCoreSampleDomainTests : SampleDomainTests<ConcertApiEntityFrameworkCoreTestModule>
{

}
