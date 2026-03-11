using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mission10_Meek.Data;

namespace Mission10_Meek.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BowlersController(BowlingLeagueContext context) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<BowlerDto>>> GetBowlers()
    {
        var bowlers = await context.Bowlers
            .Include(b => b.Team)
            .Where(b => b.Team != null && (b.Team.TeamName == "Marlins" || b.Team.TeamName == "Sharks"))
            .OrderBy(b => b.BowlerLastName)
            .ThenBy(b => b.BowlerFirstName)
            .Select(b => new BowlerDto(
                b.BowlerID,
                b.BowlerFirstName,
                b.BowlerMiddleInit,
                b.BowlerLastName,
                b.Team!.TeamName,
                b.BowlerAddress,
                b.BowlerCity,
                b.BowlerState,
                b.BowlerZip,
                b.BowlerPhoneNumber
            ))
            .ToListAsync();

        return Ok(bowlers);
    }
}

public record BowlerDto(
    int BowlerID,
    string? BowlerFirstName,
    string? BowlerMiddleInit,
    string? BowlerLastName,
    string TeamName,
    string? BowlerAddress,
    string? BowlerCity,
    string? BowlerState,
    string? BowlerZip,
    string? BowlerPhoneNumber
);
