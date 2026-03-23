using Microsoft.AspNetCore.Builder;
using ConcertApi;
using Volo.Abp.AspNetCore.TestBase;

var builder = WebApplication.CreateBuilder();

builder.Environment.ContentRootPath = GetWebProjectContentRootPathHelper.Get("ConcertApi.Web.csproj");
await builder.RunAbpModuleAsync<ConcertApiWebTestModule>(applicationName: "ConcertApi.Web" );

public partial class Program
{
}
