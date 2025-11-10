using BookingSystem.BLL.Interface;
using BookingSystem.DAL.Dto;
using Microsoft.AspNetCore.Mvc;

namespace BookingSystem.API.Controllers;

[ApiController]
[Route("[controller]")]
public class BookingSystemController : ControllerBase
{
    public readonly ISeatAvailabilityService seatAvailabilityService;
    public BookingSystemController(ISeatAvailabilityService seatAvailabilityService)
    {
        this.seatAvailabilityService = seatAvailabilityService;
    }
    [HttpGet]
    public async Task<IEnumerable<SeatAvailabilityResponseDto>> GetSeatAvailability(string selectedDate)
    {
        return await seatAvailabilityService.GetSeatAvailabilityService(selectedDate);
    }

    [HttpPost]
    public async Task<BookSeatsResponseDto> UpdateSeat(BookSeatsRequestDto bookSeatsRequestDto)
    {
       return await seatAvailabilityService.UpdateSeatService(bookSeatsRequestDto);
    }
}