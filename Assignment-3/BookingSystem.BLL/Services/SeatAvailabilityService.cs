using BookingSystem.BLL.Interface;
using BookingSystem.DAL.Dto;
using BookingSystem.DAL.Interface;


public class SeatAvailabilityService : ISeatAvailabilityService
{
    public readonly ISeatAvailabilityRepository seatAvailabilityRepository;
    public SeatAvailabilityService(ISeatAvailabilityRepository seatAvailabilityRepository)
    {
        this.seatAvailabilityRepository = seatAvailabilityRepository;
    }

    public async Task<IEnumerable<SeatAvailabilityResponseDto>> GetSeatAvailabilityService(string selectedDate)
    {
        return await seatAvailabilityRepository.GetAllSeatAvailability(selectedDate);
    }
    public async Task<BookSeatsResponseDto> UpdateSeatService(BookSeatsRequestDto bookSeatsRequestDto)
    {
        return await seatAvailabilityRepository.UpdateSeatRepo(bookSeatsRequestDto);
    }

}