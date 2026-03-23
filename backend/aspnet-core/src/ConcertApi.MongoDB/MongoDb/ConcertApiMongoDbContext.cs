using Volo.Abp.Data;
using Volo.Abp.MongoDB;

namespace ConcertApi.MongoDB;

[ConnectionStringName("Default")]
public class ConcertApiMongoDbContext : AbpMongoDbContext
{
    /* Add mongo collections here. Example:
     * public IMongoCollection<Question> Questions => Collection<Question>();
     */

    protected override void CreateModel(IMongoModelBuilder modelBuilder)
    {
        base.CreateModel(modelBuilder);

        //modelBuilder.Entity<YourEntity>(b =>
        //{
        //    //...
        //});
    }
}
