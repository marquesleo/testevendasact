using System.ComponentModel.DataAnnotations.Schema;
using Dominio.Enums;

namespace Dominio.Entities;

public class Order : BaseEntitie
{
    public short SellNumber { get; set; }
    public DateTime OrderDate { get; set; }
    public virtual Branch Branch { get; set; }
    public virtual Client Client { get; set; }
    public Guid ClientId { get; set; }
    public Guid BranchId { get; set; }
    public StatusOrder Status { get; set; }
    
    [NotMapped]
    public decimal Total { get; set; }
    public List<ItemOrder> Items { get; set; } = new();
    
    
    public void CalculateTotal()
    {
        Total = Items.Sum(i => i.Total);
    }
}