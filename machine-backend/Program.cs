
using garmentsiq.Data;
using garmentsiq.Services;
using garmentsiq.Factories; // <-- ADD THIS: To use IAppDbContextFactory
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using DotNetEnv;
using garmentsiq.Extensions;
using GarmentsIQ.Services;
using garmentsiq.DapperConnection;

Env.Load();

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddMemoryCache();
// Controllers
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler =
            System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
        options.JsonSerializerOptions.WriteIndented = true;
    });

// Swagger
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "DotNetWebapi",
        Version = "v1"
    });
});

// HttpClient
builder.Services.AddHttpClient();

// Register EF + Dapper
builder.Services.AddDatabaseConnection(builder.Configuration);



// Services

builder.Services.AddScoped<LoginService>();
builder.Services.AddSingleton<garmentsiq.IdentityServices.IdentityPasswordService>();
builder.Services.AddScoped<garmentsiq.IdentityServices.UserRegistrationService>();
builder.Services.AddScoped<garmentsiq.UserRole.RoleService>();
builder.Services.AddScoped<PermissionsService>();
builder.Services.AddScoped<PermissionGroupService>();
builder.Services.AddScoped<IMailService, MailService>();


builder.Services.AddScoped<MachineComplainService>();
builder.Services.AddScoped<UnitService>();
builder.Services.AddScoped<ZoneService>();
builder.Services.AddScoped<MachineService>();
builder.Services.AddScoped<OperatorService>();
builder.Services.AddScoped<RepairTicketInfo>();
builder.Services.AddScoped<DapperService>();
builder.Services.AddScoped<SparePartsService>();

// CORS - Updated configuration
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins(
                "http://127.0.0.1:4200",
                "http://localhost:4200",
                "http://127.0.0.1:5006",
                "http://192.168.10.232:81",  
                "http://192.168.10.232", 
                "http://localhost:5006",
                "http://127.0.0.1:5000",  // Add your API port
                "http://localhost:5000"    // Add your API port
            )
            .AllowAnyMethod()
            .AllowAnyHeader()
            .SetIsOriginAllowedToAllowWildcardSubdomains()
            .SetPreflightMaxAge(TimeSpan.FromSeconds(86400)); // Cache preflight for 24 hours
    });
});

var app = builder.Build();

// --- CORRECTED DB TEST ---
//  using (var scope = app.Services.CreateScope())
// {
//     // 1. Get the factory from the DI container
//     var contextFactory = scope.ServiceProvider.GetRequiredService<IAppDbContextFactory>();

//     // 2. Test the Planning database connection
//     try
//     {
//         using var planningDb = contextFactory.CreateDbContext(DatabaseConnectionName.Planning);
//         if (planningDb.Database.CanConnect())
//         {
//             Console.ForegroundColor = ConsoleColor.Green;
//             Console.WriteLine("✔ Planning database connection successful!");
//         }
//         else
//         {
//             Console.ForegroundColor = ConsoleColor.Yellow;
//             Console.WriteLine("! Planning database connection could not be established.");
//         }
//     }
//     catch (Exception ex)
//     {
//         Console.ForegroundColor = ConsoleColor.Red;
//         Console.WriteLine("✘ Planning database connection failed!");
//         Console.WriteLine(ex.Message);
//     }

//     // 3. Test the Woven database connection
//     try
//     {
//         using var wovenDb = contextFactory.CreateDbContext(DatabaseConnectionName.Woven);
//         if (wovenDb.Database.CanConnect())
//         {
//             Console.ForegroundColor = ConsoleColor.Green;
//             Console.WriteLine("✔ Woven database connection successful!");
//         }
//         else
//         {
//             Console.ForegroundColor = ConsoleColor.Yellow;
//             Console.WriteLine("! Woven database connection could not be established.");
//         }
//     }
//     catch (Exception ex)
//     {
//         Console.ForegroundColor = ConsoleColor.Red;
//         Console.WriteLine("✘ Woven database connection failed!");
//         Console.WriteLine(ex.Message);
//     }

//     Console.ResetColor();
// }
// --- END OF CORRECTED DB TEST ---

if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
    app.UseSwagger();
    app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "DotNetWebapi v1"));
}

// Middleware order - IMPORTANT
app.UseStaticFiles();
app.UseRouting();
app.UseCors("AllowAngular");  // MUST be after UseRouting() and before UseAuthorization()
app.UseAuthorization();

app.MapGet("/", () => "API Running...");
app.MapControllers();

app.Run();