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
        public async Task<IEnumerable<dynamic>> GetNocPendingListAsync(
            string? stlCode = null,
            int? buyerId = null,
            int? seasonId = null)
        {
            _logger.LogInformation("Fetching NocPendingList data");

            string sql = @"
SELECT 
    sm.StlCode, 
    sm.StlDesc AS Style,
    sm.PkD AS KnittStartDate,
    sm.Bur_Name AS BuyerName,
        yrm.RequisitionDate as RequisitionDate, 

    (SELECT ISNULL(SUM(POQty), 1)
     FROM MC01.dbo.tbl_Merstlpo
     WHERE StlID = sm.StlCode
       AND PONo <> '-') AS pottlqty,

    (SELECT MIN(ExftyNew)
     FROM MC01.dbo.tbl_Merstlpo AS tbl_Merstlpo_3
     WHERE StlID = sm.StlCode
       AND PONo <> '-') AS ExftyNew,

    (SELECT MAX(ExftyNew)
     FROM MC01.dbo.tbl_Merstlpo AS tbl_Merstlpo_2
     WHERE StlID = sm.StlCode
       AND PONo <> '-') AS lastExftyNew,

    yrm.status AS NocStatus

FROM [Planning_NW].[dbo].[VW_StyleMaster] sm

LEFT JOIN [Planning_NW].[dbo].[YarnRequisitionMaster] yrm
    ON yrm.StyleCode = sm.StlCode

WHERE NOT EXISTS (
    SELECT 1
    FROM YarnNocList yn
    WHERE yn.StyleCode = sm.StlCode
)

ORDER BY sm.StlCode DESC;


";


            return await _dapper.QueryAsync<dynamic>(
                sql,
                Data.DatabaseConnectionName.Planning

            );
        }










           public async Task<IEnumerable<dynamic>> GetBuyerListAsync()
            {
                _logger.LogInformation("Fetching BuyerList data");

                string sql = @"
                    SELECT 
                        Bur_Code AS BuyerId,
                        Bur_Name AS BuyerName
                    FROM [Planning_NW].[dbo].[VW_Buyerlist]


                    ";
                return await _dapper.QueryAsync<dynamic>(
                    sql,
                    Data.DatabaseConnectionName.Planning

                );
            }
    
    

     public async Task<IEnumerable<dynamic>> GetBuyerWiseStyleListAsync(int buyerId)
            {
                _logger.LogInformation("Fetching BuyerList data");

                string sql = @"
                    SELECT DISTINCT 
                        BuyerId AS BuyerId,
                        Bur_Name AS BuyerName,
                        SupName as SupplierName,
                        StlCode AS StyleCode,
                        StlDesc AS StyleName,
                        StlQty as StyleQty
                    FROM [Planning_NW].[dbo].[VW_StyleMaster]
                    WHERE BuyerId = @BuyerId


                    ";
                return await _dapper.QueryAsync<dynamic>(
                    sql,
                    Data.DatabaseConnectionName.Planning,
                    new { BuyerId = buyerId }

                );
            }
    
    


       public async Task<IEnumerable<dynamic>> GetCompanyListAsync()
            {
                _logger.LogInformation("Fetching CompanyList data");

                string sql = @"
                    SELECT DISTINCT 
                        CompID AS CompanyId,
                        Comp_Name AS CompanyName,
                        ShortForm AS ShortForm
                    FROM [Planning_NW].[dbo].[VW_Company]
                


                    ";
                return await _dapper.QueryAsync<dynamic>(
                    sql,
                    Data.DatabaseConnectionName.Planning,null
                );
            }
    
    }  
}
