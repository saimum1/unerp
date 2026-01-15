using garmentsiq.Dto;
using garmentsiq.Services;
using Microsoft.AspNetCore.Mvc;
namespace garmentsiq.Controllers
{
    [Route("api/v1/dashboard")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly DashboardService _service;
        private readonly ILogger<DashboardController> _logger;

        public DashboardController(DashboardService service, ILogger<DashboardController> logger)
        {
            _service = service;
            _logger = logger;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllDownMAchines([FromQuery] int? unitId)
        {
            var data = await _service.GetDownMachineAllRawAsync(unitId);
            return Ok(data);
        }




        [HttpGet("lasttwelvemonthdata")]
        public async Task<IActionResult> GetLastThwelvemonthData()
        {
            var data = await _service.GetMonthWiseDowntimeData();
            return Ok(data);
        }


        [HttpGet("zonewise")]
        public async Task<IActionResult> GetZoneWiseDowntime([FromQuery] int year, [FromQuery] int month, [FromQuery] int unitId)
        {
            if (year <= 0 || month <= 0 || unitId <= 0)
                return BadRequest("Year, Month, and UnitId are required");

            var data = await _service.GetZoneWiseDowntimeAsync(year, month, unitId);
            return Ok(data);
        }




        [HttpGet("unitzoneuser")]
        public async Task<IActionResult> GetAllByUnitAndZone([FromQuery] int? unitId, [FromQuery] int? zoneId)
        {
            var result = await _service.GetAllByUnitAndZoneAsync(unitId, zoneId);
            if (result == null)
                return StatusCode(500, new { success = false, message = "Failed to fetch users." });

            return Ok(new
            {
                success = true,
                message = "Users fetched successfully.",
                data = result
            });
        }




        [HttpGet("active")]
        public async Task<IActionResult> GetActive()
        {
            var data = await _service.GetActiveAsync();
            return Ok(data);
        }

        [HttpGet("with-details")]
        public async Task<IActionResult> GetWithDetails()
        {
            var result = await _service.GetActiveWithDetailsAsync();
            return Ok(result);
        }

        [HttpGet("{CompId}")]
        public async Task<IActionResult> GetById(int CompId)
        {
            var compalin = await _service.GetByIdAsync(CompId);
            if (compalin == null)
                return NotFound(new { success = false, message = "Record not found." });

            return Ok(compalin);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] MachineComplainDto dto)
        {
            try
            {
                var created = await _service.CreateAsync(dto);

                return Ok(new
                {
                    success = true,
                    message = "Machine complain created successfully.",
                    result = created
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating Machine complain");
                return StatusCode(500, new { success = false, message = "Error creating Machine complain" });
            }
        }

        [HttpPut("{CompId}")]
        public async Task<IActionResult> Update(int CompId, [FromBody] MachineComplainDto dto)
        {
            try
            {
                var updated = await _service.UpdateAsync(CompId, dto);

                if (updated == null)
                    return NotFound(new { success = false, message = "Record not found." });

                return Ok(new
                {
                    success = true,
                    message = "Machine Complain updated successfully.",
                    result = updated
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating Machine Complain");
                return StatusCode(500, new { success = false, message = "Error updating record." });
            }
        }

        [HttpDelete("{CompId}")]
        public async Task<IActionResult> Delete(int CompId)
        {
            try
            {
                var deleted = await _service.DeleteAsync(CompId);

                if (!deleted)
                    return NotFound(new { success = false, message = "Record not found." });

                return Ok(new
                {
                    success = true,
                    message = "Machine Complain deleted successfully."
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting Machine Complain");
                return StatusCode(500, new { success = false, message = "Error deleting record." });
            }
        }















        // Add to MachineComplainController.cs

        [HttpPost("{CompId}/punch-in")]
        public async Task<IActionResult> PunchIn(int CompId, [FromBody] PunchInDto dto)
        {
            try
            {
                // For now, we pass TechId from body. In a real app, get it from User.Identity.
                var success = await _service.PunchInAsync(CompId, dto.TechId);

                if (!success)
                    return NotFound(new { success = false, message = "Record not found." });

                return Ok(new { success = true, message = "Punched In successfully." });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error punching in");
                return StatusCode(500, new { success = false, message = "Error punching in." });
            }
        }

        [HttpPost("{CompId}/punch-out")]
        public async Task<IActionResult> PunchOut(int CompId)
        {
            try
            {
                var success = await _service.PunchOutAsync(CompId);

                if (!success)
                    return NotFound(new { success = false, message = "Record not found." });

                return Ok(new { success = true, message = "Punched Out successfully." });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error punching out");
                return StatusCode(500, new { success = false, message = "Error punching out." });
            }
        }

        // Helper DTO for Punch In
        public class PunchInDto
        {
            public int TechId { get; set; }
        }
    }
}
