using ConcertApi.Localization;
using Volo.Abp.AspNetCore.Mvc.UI.RazorPages;

namespace ConcertApi.Web.Pages;

public abstract class ConcertApiPageModel : AbpPageModel
{
    protected ConcertApiPageModel()
    {
        LocalizationResourceType = typeof(ConcertApiResource);
    }
}
