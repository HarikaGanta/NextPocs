using System.Data;
using BookingSystem.DAL.Dto;
using BookingSystem.DAL.Interface;
using Dapper;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

namespace BookingSystem.DAL.Repo;

public class SeatAvailabilityRepository : ISeatAvailabilityRepository
{
    private readonly string _connectionString;

    public SeatAvailabilityRepository(IConfiguration config)
    {
        _connectionString = config.GetConnectionString("DefaultConnection")!;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);

    public async Task<IEnumerable<SeatAvailabilityResponseDto>> GetAllSeatAvailability(string selectedDate)
    {
        using var connection = CreateConnection();
        var param = new DynamicParameters();
        param.Add("@selectedDate", selectedDate, DbType.Date);

        var res = await connection.QueryAsync<SeatAvailabilityResponseDto>(
            "GetSeatAvailabilityByDate",
            param,
            commandType: CommandType.StoredProcedure
        );

        return res;
    }

    
    public async Task<BookSeatsResponseDto> UpdateSeatRepo(BookSeatsRequestDto bookSeatsRequestDto )
    {
        if (bookSeatsRequestDto.SeatIds == null || bookSeatsRequestDto.SeatIds.Count == 0)
            throw new ArgumentException("No seats provided for booking.");

        using var connection = CreateConnection();

        var scheduleId = await connection.QueryFirstOrDefaultAsync<int>(
            "SELECT TOP 1 schedule_id FROM BusSchedule WHERE date = @Date",
            new { Date = bookSeatsRequestDto.BookingDate }
        );

        if (scheduleId == 0)
            throw new InvalidOperationException("No schedule found for the given date.");

        
        var seatsAvailability = await GetAllSeatAvailability(bookSeatsRequestDto.BookingDate);

        
        var alreadyBookedSeats = seatsAvailability
            .Where(s => bookSeatsRequestDto.SeatIds.Contains(s.SeatId) && s.Status == "Booked")
            .Select(s => s.SeatId)
            .ToList();

        if (alreadyBookedSeats.Any())
        {
            var bookedSeatsStr = string.Join(",", alreadyBookedSeats);
            throw new InvalidOperationException($"The following seats are already booked: {bookedSeatsStr}");
        }
       
        var param = new DynamicParameters();
        param.Add("@schedule_id", scheduleId, DbType.Int32);
        param.Add("@passenger_id", bookSeatsRequestDto.PassengerId, DbType.Int32);
        param.Add("@total_amount", bookSeatsRequestDto.TotalAmount, DbType.Decimal);
        param.Add("@seat_ids", string.Join(",", bookSeatsRequestDto.SeatIds), DbType.String);

        var result = await connection.QueryFirstOrDefaultAsync<BookSeatsResponseDto>(
            "BookMultipleSeats",
            param,
            commandType: CommandType.StoredProcedure
        );

        return result;
    }
}
