using Dominio.Entities;
using Dominio.Repository;
using InfraEstructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace InfraEstructure.Repositories;

public class OrderRepository(AppDbContext context) : IOrderRepository
{
    public async Task CreateAsync(Order entity)
    {
        await context.Orders.AddAsync(entity);
        await context.SaveChangesAsync();
    }

    public async Task UpdateAsync(Order entity)
    {
        var order = await context.Orders
            .Include(o => o.Items)
            .FirstOrDefaultAsync(o => o.Id == entity.Id);

        if (order == null)
            throw new Exception("Order not found");

        // 🔹 Atualiza Order
        context.Entry(order).CurrentValues.SetValues(entity);

        // Garante que Items não seja null
        entity.Items ??= new List<ItemOrder>();

        // 🔹 Remove itens excluídos
        foreach (var dbItem in order.Items.ToList())
        {
            if (!entity.Items.Any(i => i.Id == dbItem.Id))
            {
                context.ItemOrders.Remove(dbItem);
            }
        }

        // 🔹 ADD / UPDATE itens
        foreach (var item in entity.Items)
        {
            if (item.Id == Guid.Empty)
            {
                // NOVO ITEM
                item.OrderId = order.Id;
                order.Items.Add(item); // 👈 não use context.Add aqui
            }
            else
            {
                var dbItem = order.Items.FirstOrDefault(i => i.Id == item.Id);
                if (dbItem != null)
                {

                    var result = dbItem.Update(item.Quantity, item.Price,item.Discount,item.Item);
                    if (result.IsFailure)
                        throw new Exception(result.Error);
                    
                    continue;
                  
                }
            }
        }
        await context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Order entity)
    {
        var order = await context.Orders.AsNoTracking()
            .Include(o => o.Items)
            .FirstOrDefaultAsync(o => o.Id == entity.Id);

        if (order is null)
            return;

        context.Orders.Remove(order);
        await context.SaveChangesAsync();
    }

    public async Task<IEnumerable<Order>> GetAllAsync()
    {
        return await context
            .Orders
            .Include(b => b.Branch).AsNoTracking() 
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .Include(c=> c.Client).AsNoTracking()
            .ToListAsync();
    }

    public async Task<Order> GetByIdAsync(Guid id)
    {
        return await context.Orders
            .Include(b => b.Branch).AsNoTracking() 
            .Include(o => o.Items)
            .ThenInclude(i => i.Product)
            .Include(c=> c.Client).AsNoTracking()
            .FirstOrDefaultAsync(e => e.Id == id, CancellationToken.None);
    }
}