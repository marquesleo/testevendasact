using Dominio.Entities;
using Dominio.Repository;
using InfraEstructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace InfraEstructure.Repositories;

public class ClientRepository(AppDbContext context)  : IClientRepository
{
    public async Task CreateAsync(Client entity)
    {
        await context.Clients.AddAsync(entity);
        await context.SaveChangesAsync();
    }

    public async Task UpdateAsync(Client entity)
    {
        context.Clients.Update(entity);
        await context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Client entity)
    {
        context.Clients.Remove(entity);
        await context.SaveChangesAsync();
    }

    public async Task<IEnumerable<Client>> GetAllAsync()
    {
        return await context.Clients.AsNoTracking()
            .ToListAsync();
    }

    public async Task<Client> GetByIdAsync(Guid id)
    {
        return await context.Clients.AsNoTracking().FirstOrDefaultAsync(e => e.Id == id, CancellationToken.None);
    }
}