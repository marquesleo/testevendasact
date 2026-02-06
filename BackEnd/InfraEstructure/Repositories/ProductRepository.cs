using Dominio.Entities;
using Dominio.Repository;
using InfraEstructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace InfraEstructure.Repositories;

public class ProductRepository(AppDbContext context)  : IProductRepository
{
    public async Task CreateAsync(Product entity)
    {
        await context.Products.AddAsync(entity);
        await context.SaveChangesAsync();
    }

    public async Task UpdateAsync(Product entity)
    {
        context.Products.Update(entity);
        await context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Product entity)
    {
        context.Products.Remove(entity);
        await context.SaveChangesAsync();
    }

    public async Task<IEnumerable<Product>> GetAllAsync()
    {
        return await context.Products.AsNoTracking()
            .ToListAsync();
    }

    public async Task<Product> GetByIdAsync(Guid id)
    {
        return await context.Products.AsNoTracking().FirstOrDefaultAsync(e => e.Id == id, CancellationToken.None);
    }
}