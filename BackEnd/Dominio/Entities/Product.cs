namespace Dominio.Entities;

public class Product: BaseEntitie
{
    public string Name { get; set; }
    
    public virtual ICollection<ItemOrder> ItemOrders { get; set; } = new List<ItemOrder>();
}