namespace Dominio.Entities;

public class Client : BaseEntitie
{
    public string Name { get; set; }
    public string Email { get; set; }
    public string Phone { get; set; }
    public string CPF { get; set; }
    
    public virtual IEnumerable<Order> Orders { get; set; }
}