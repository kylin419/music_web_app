namespace ConcertApi.Concerts;

public class ConcertDto
{
    public string Id { get; set; }
    public string TrackName { get; set; }
    public string ArtistName { get; set; }
    public string CollectionName { get; set; }
    public string ArtworkUrl { get; set; }
    public string PreviewUrl { get; set; }
    public string ReleaseDate { get; set; }
}