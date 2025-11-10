
using BookingSystem.BLL.Interface;

using BookingSystem.DAL.Interface;
using BookingSystem.DAL.Repo;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// ✅ Swagger + OpenAPI setup
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ✅ Dependency Injection for your layers
builder.Services.AddScoped<ISeatAvailabilityRepository, SeatAvailabilityRepository>();
builder.Services.AddScoped<ISeatAvailabilityService, SeatAvailabilityService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowNextApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000") // your Next.js app URL
                  .AllowAnyHeader()
                  .AllowAnyMethod()
                  .AllowCredentials();
        });
});

var app = builder.Build();
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();
app.UseRouting();

// ✅ Must come BEFORE UseAuthorization / MapControllers
app.UseCors("AllowNextApp");

app.MapControllers();

app.Run();
