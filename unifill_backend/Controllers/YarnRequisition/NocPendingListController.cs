using garmentsiq.Dto;
using garmentsiq.Services;
using Microsoft.AspNetCore.Mvc;
namespace garmentsiq.Controllers
{
    [Route("api/v1/styleandnoc")]
    [ApiController]
    public class NocPendingListController : ControllerBase
    {
        private readonly NocPendingandStyleService _nocyarnservice;
        private readonly ILogger<NocPendingListController> _logger;

        public NocPendingListController(NocPendingandStyleService nocyarnservice, ILogger<NocPendingListController> logger)
        {
            _nocyarnservice = nocyarnservice;
            _logger = logger;
        }

        [HttpGet]
        public async Task<IActionResult> GetNocPendingList()
        {
            var data = await _nocyarnservice.GetNocPendingListAsync();
            return Ok(data);
        }

        [HttpGet("buyerlist")]
        public async Task<IActionResult> GetBuyerList()
        {
            var data = await _nocyarnservice.GetBuyerListAsync();
            return Ok(data);
        }


     [HttpGet("buyerwisestylelist/{buyerId}")]
        public async Task<IActionResult> GetBuyerWiseStyleList(int buyerId)
        {
            var data = await _nocyarnservice.GetBuyerWiseStyleListAsync(buyerId);
            return Ok(data);
        }

        
        [HttpGet("companylist")]
        public async Task<IActionResult> GetCompanyList( )
        {
            var data = await _nocyarnservice.GetCompanyListAsync();
            return Ok(data);
        }
    
    }
}
