using garmentsiq.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace garmentsiq.Factories
{
    public class AppDbContextFactory : IAppDbContextFactory
    {
        private readonly ILoggerFactory _loggerFactory;

        // You can inject dependencies like ILoggerFactory if needed
        public AppDbContextFactory(ILoggerFactory loggerFactory)
        {
            _loggerFactory = loggerFactory;
        }

        public AppDBContext CreateDbContext(DatabaseConnectionName connectionName)
        {
            var connectionString = GetConnectionString(connectionName);

            var optionsBuilder = new DbContextOptionsBuilder<AppDBContext>();
            optionsBuilder.UseSqlServer(connectionString)
                          .EnableSensitiveDataLogging()
                          .UseLoggerFactory(_loggerFactory); // Example of using an injected service

            return new AppDBContext(optionsBuilder.Options);
        }

        private string GetConnectionString(DatabaseConnectionName connectionName)
        {
            string envVarName = connectionName switch
            {
                DatabaseConnectionName.Planning => "DB_CONNECTION_Planning",
                DatabaseConnectionName.Woven => "DB_CONNECTION_Woven",
                DatabaseConnectionName.Accessify => "DB_CONNECTION_Accessify",
                   DatabaseConnectionName.Maintenance => "DB_CONNECTION_Maintenance",
                _ => throw new ArgumentException($"Unknown connection name: {connectionName}")
            };

            var connectionString = Environment.GetEnvironmentVariable(envVarName)
                ?? throw new InvalidOperationException($"Connection string for '{connectionName}' is missing from environment variables.");

            return connectionString;
        }
    }
}