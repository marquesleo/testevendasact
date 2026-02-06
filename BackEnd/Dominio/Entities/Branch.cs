namespace Dominio.Entities;

public class Branch : BaseEntitie
{
    public string Name { get; set; }
    
    public virtual IEnumerable<Order> Orders { get; set; }
}