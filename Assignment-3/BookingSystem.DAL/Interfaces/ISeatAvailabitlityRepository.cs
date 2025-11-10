using BookingSystem.DAL.Dto;

namespace BookingSystem.DAL.Interface;

public interface ISeatAvailabilityRepository
{
    public Task<IEnumerable<SeatAvailabilityResponseDto>> GetAllSeatAvailability(string selectedDate);
    public Task<BookSeatsResponseDto> UpdateSeatRepo(BookSeatsRequestDto bookSeatsRequestDto);
}

