using ConcertApi.Samples;
using Xunit;

namespace ConcertApi.EntityFrameworkCore.Applications;

[Collection(ConcertApiTestConsts.CollectionDefinitionName)]
public class EfCoreSampleAppServiceTests : SampleAppServiceTests<ConcertApiEntityFrameworkCoreTestModule>
{

}
