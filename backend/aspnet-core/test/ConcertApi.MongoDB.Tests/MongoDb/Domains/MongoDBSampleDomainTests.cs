using ConcertApi.Samples;
using Xunit;

namespace ConcertApi.MongoDB.Domains;

[Collection(ConcertApiTestConsts.CollectionDefinitionName)]
public class MongoDBSampleDomainTests : SampleDomainTests<ConcertApiMongoDbTestModule>
{

}
