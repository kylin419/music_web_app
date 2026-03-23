using Xunit;

namespace ConcertApi.EntityFrameworkCore;

[CollectionDefinition(ConcertApiTestConsts.CollectionDefinitionName)]
public class ConcertApiEntityFrameworkCoreCollection : ICollectionFixture<ConcertApiEntityFrameworkCoreFixture>
{

}
