namespace BookingSystem.DAL.Dto;
public class BookSeatsResponseDto
{
    public int BookingGroupId { get; set; }       
    public List<int> BookedSeatIds { get; set; } 
    public string Message { get; set; }           
}
