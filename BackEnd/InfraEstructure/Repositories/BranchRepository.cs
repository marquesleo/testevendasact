using Dominio.Entities;
using Dominio.Repository;
using InfraEstructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace InfraEstructure.Repositories;

public class BranchRepository(AppDbContext context) : IBranchRepository
{
    public async Task CreateAsync(Branch entity)
    {
        await context.Branches.AddAsync(entity);
        await context.SaveChangesAsync();
    }

    public async Task UpdateAsync(Branch entity)
    {
        context.Branches.Update(entity);
        await context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Branch entity)
    {
        context.Branches.Remove(entity);
        await context.SaveChangesAsync();
    }

    public async Task<IEnumerable<Branch>> GetAllAsync()
    {
        return await context.Branches.AsNoTracking()
            .ToListAsync();
    }

    public async Task<Branch> GetByIdAsync(Guid id)
    {
        return await context.Branches.AsNoTracking().FirstOrDefaultAsync(e => e.Id == id, CancellationToken.None);
    }
}