namespace Cinema.Api.Models;

public class Seat
{
    public int Id { get; set; }
    public int Row { get; set; }      
    public int Number { get; set; }   
    
    public int RoomId { get; set; }
}