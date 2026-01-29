using garmentsiq.DapperConnection;
using Microsoft.Extensions.Logging;

namespace garmentsiq.Services
{
    public class NocPendingandStyleService
    {
        private readonly DapperService _dapper;
        private readonly ILogger<NocPendingandStyleService> _logger;

        public NocPendingandStyleService(
            DapperService dapper,
            ILogger<NocPendingandStyleService> logger)
        {
            _dapper = dapper;
            _logger = logger;
        }

        /// <summary>
        /// Get noc pending list data (no DTO, raw dynamic)
        /// </summary>
        public async Task<IEnumerable<dynamic>> GetNocPendingListAsync(
            string? stlCode = null,
            int? buyerId = null,
            int? seasonId = null)
        {
            _logger.LogInformation("Fetching NocPendingList data");

string sql = @"
   SELECT 
    StlCode, 
    OrderType,
    OrderMotherCompany,
    smvZipper,
    smvbtn
FROM VW_StyleMaster
ORDER BY StlCode DESC;

";


            return await _dapper.QueryAsync<dynamic>(
                sql,
                Data.DatabaseConnectionName.Planning
             
            );
        }
    }
}
