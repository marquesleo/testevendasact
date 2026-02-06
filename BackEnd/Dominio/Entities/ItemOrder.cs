using System.ComponentModel.DataAnnotations.Schema;
using CSharpFunctionalExtensions;

namespace Dominio.Entities;

public class ItemOrder : BaseEntitie
{
    public Product Product { get; set; }
    public Guid ProductId { get; private set; }
    public short Item { get; private set; }
    public int Quantity { get; private set; }
    public decimal Price { get; private set; }
    public decimal Discount { get; private set; }
    
    
    [NotMapped]
    public decimal Total =>
        (Quantity * Price) - Discount;

    public Guid OrderId { get; set; }
    public virtual Order Order { get; set; }
    public  Result Update(int quantity, decimal price,decimal discount, short item)
    {
        if (quantity > 20)
            return Result.Failure("It is not permitted to sell more than 20 items of the same product.");

        Quantity = quantity;
        Price = price;
        Item = item;

        CalculateDiscount(discount);
        return Result.Success();
    }
    
    public static Result<ItemOrder> Create(
        Guid productId,
        short item,
        int quantity,
        decimal price,
        decimal discount)
    {
        if (quantity > 20)
            return Result.Failure<ItemOrder>(
                "It is not permitted to sell more than 20 items of the same product.");

        var itemOrder = new ItemOrder
        {
            ProductId = productId,
            Item = item,
            Quantity = quantity,
            Price = price,
            Discount = discount
        };

        itemOrder.CalculateDiscount(discount);

        return Result.Success(itemOrder);
    }
    
    private void CalculateDiscount(decimal discount )
    {
        var subtotal = Quantity * Price;

        Discount = Quantity switch
        {
            >= 10 and <= 20 => subtotal * 0.20m,
            >= 4 and < 10 => subtotal * 0.10m,
            _ => discount
        };
    }
    
}