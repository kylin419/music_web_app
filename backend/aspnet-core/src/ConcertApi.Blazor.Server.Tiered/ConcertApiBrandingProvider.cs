using Microsoft.Extensions.Localization;
using ConcertApi.Localization;
using Volo.Abp.DependencyInjection;
using Volo.Abp.Ui.Branding;

namespace ConcertApi.Blazor.Server.Tiered;

[Dependency(ReplaceServices = true)]
public class ConcertApiBrandingProvider : DefaultBrandingProvider
{
    private IStringLocalizer<ConcertApiResource> _localizer;

    public ConcertApiBrandingProvider(IStringLocalizer<ConcertApiResource> localizer)
    {
        _localizer = localizer;
    }

    public override string AppName => _localizer["AppName"];
}
