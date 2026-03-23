using ConcertApi.MongoDB;
using ConcertApi.Samples;
using Xunit;

namespace ConcertApi.MongoDb.Applications;

[Collection(ConcertApiTestConsts.CollectionDefinitionName)]
public class MongoDBSampleAppServiceTests : SampleAppServiceTests<ConcertApiMongoDbTestModule>
{

}
