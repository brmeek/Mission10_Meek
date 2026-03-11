using System.ComponentModel.DataAnnotations;

namespace Mission10_Meek.Models;

public class Team
{
    [Key]
    public int TeamID { get; set; }

    [MaxLength(50)]
    public required string TeamName { get; set; }

    public int? CaptainID { get; set; }
}