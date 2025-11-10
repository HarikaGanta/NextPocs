namespace BookingSystem.DAL.Dto;
public class SeatAvailabilityResponseDto
{
    public int SeatId { get; set; }           // BusSeat.seat_id
    public string SeatNumber { get; set; }    // BusSeat.seat_number
    public string SeatType { get; set; }      // SeatType.seat_type_name
    public decimal Price { get; set; }        // Calculated fare or multiplier
    public string Status { get; set; }        // "Available" or "Booked"
}
