using Microsoft.EntityFrameworkCore;
using Mission10_Meek.Models;

namespace Mission10_Meek.Data;

public class BowlingLeagueContext(DbContextOptions<BowlingLeagueContext> options) : DbContext(options)
{
    public DbSet<Bowler> Bowlers => Set<Bowler>();
    public DbSet<Team> Teams => Set<Team>();
}