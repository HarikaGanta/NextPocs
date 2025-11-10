namespace BookingSystem.DAL.Dto;
public class BookSeatsRequestDto
{
    public string BookingDate { get; set; }           // BusSchedule.schedule_id
    public int PassengerId { get; set; }          // Passenger making the booking
    public decimal TotalAmount { get; set; }      // Total fare for all seats
    public List<int> SeatIds { get; set; }        // List of BusSeat IDs to book
}

