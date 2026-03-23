using ConcertApi.Localization;
using Volo.Abp.AspNetCore.Components;

namespace ConcertApi.Blazor.WebApp.Tiered.Client;

public abstract class ConcertApiComponentBase : AbpComponentBase
{
    protected ConcertApiComponentBase()
    {
        LocalizationResource = typeof(ConcertApiResource);
    }
}
