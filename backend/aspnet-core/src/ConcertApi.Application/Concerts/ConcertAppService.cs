using System.Net.Http;
using System.Threading.Tasks;
using Volo.Abp.Application.Services;
using Newtonsoft.Json.Linq;
using System.Collections.Generic;
using System.Linq;

namespace ConcertApi.Concerts;

public class ConcertAppService : ApplicationService
{
    private readonly HttpClient _httpClient = new HttpClient();

    public async Task<List<ConcertDto>> GetListAsync(string keyword = "Jay Chou")
    {
        var url = $"https://itunes.apple.com/search?term={System.Net.WebUtility.UrlEncode(keyword)}&entity=song&limit=30";

        var response = await _httpClient.GetStringAsync(url);
        var json = JObject.Parse(response);
        var results = json["results"] as JArray;

        var result = results?
            .Select(x => new ConcertDto
            {
                Id = x["trackId"]?.ToString(),
                TrackName = x["trackName"]?.ToString(),
                ArtistName = x["artistName"]?.ToString(),
                CollectionName = x["collectionName"]?.ToString(),
                ArtworkUrl = x["artworkUrl100"]?.ToString(),
                PreviewUrl = x["previewUrl"]?.ToString(),
                ReleaseDate = x["releaseDate"]?.ToString()
            })
            .ToList() ?? new List<ConcertDto>();

        return result;
    }

}