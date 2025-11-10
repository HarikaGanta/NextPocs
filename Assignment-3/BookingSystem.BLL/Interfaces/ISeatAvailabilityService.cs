
using BookingSystem.DAL.Dto;

namespace BookingSystem.BLL.Interface;

public interface ISeatAvailabilityService
{
    public Task<IEnumerable<SeatAvailabilityResponseDto>> GetSeatAvailabilityService(string selectedDate);
    public Task<BookSeatsResponseDto> UpdateSeatService(BookSeatsRequestDto bookSeatsRequestDto);

}