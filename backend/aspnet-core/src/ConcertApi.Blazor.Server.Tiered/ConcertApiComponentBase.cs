using ConcertApi.Localization;
using Volo.Abp.AspNetCore.Components;

namespace ConcertApi.Blazor.Server.Tiered;

public abstract class ConcertApiComponentBase : AbpComponentBase
{
    protected ConcertApiComponentBase()
    {
        LocalizationResource = typeof(ConcertApiResource);
    }
}
