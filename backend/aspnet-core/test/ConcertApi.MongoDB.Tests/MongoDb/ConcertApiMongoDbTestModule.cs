using System;
using Volo.Abp.Data;
using Volo.Abp.Modularity;

namespace ConcertApi.MongoDB;

[DependsOn(
    typeof(ConcertApiApplicationTestModule),
    typeof(ConcertApiMongoDbModule)
)]
public class ConcertApiMongoDbTestModule : AbpModule
{
    public override void ConfigureServices(ServiceConfigurationContext context)
    {
        Configure<AbpDbConnectionOptions>(options =>
        {
            options.ConnectionStrings.Default = ConcertApiMongoDbFixture.GetRandomConnectionString();
        });
    }
}
