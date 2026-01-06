using garmentsiq.DapperConnection;
using garmentsiq.Data;

namespace garmentsiq.Factories
{
    public class DapperContextFactory : IDapperContextFactory
    {
        public DapperContextFactory()
        {
            // We assume .env is loaded once at application startup (e.g., in Program.cs)
        }

        public DapperContext CreateDapperContext(DatabaseConnectionName connectionName)
        {
            // This logic maps the enum to the environment variable name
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

            // Return a new DapperContext configured for the requested database
            return new DapperContext(connectionString);
        }
    }
}