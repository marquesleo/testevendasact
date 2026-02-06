using Dominio.Entities;
using Dominio.Repository;
using InfraEstructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace InfraEstructure.Repositories;

public class UserRepository(AppDbContext context) : IUserRepository
{
    public async Task CreateAsync(User entity)
    {
        await context.Users.AddAsync(entity);
        await context.SaveChangesAsync();
    }

    public async Task UpdateAsync(User entity)
    {
        context.Users.Update(entity);
        await context.SaveChangesAsync();
    }

    public async Task DeleteAsync(User entity)
    {
        context.Users.Remove(entity);
        await context.SaveChangesAsync();
    }

    public async Task<IEnumerable<User>> GetAllAsync()
    {
        return await context.Users.AsNoTracking()
            .ToListAsync();
    }

    public async Task<User> GetByIdAsync(Guid id)
    {
        return await context.Users.AsNoTracking().FirstOrDefaultAsync(e => e.Id == id, CancellationToken.None);
    }

    public async Task<User> GetUserByEmailAsync(string email)
    {
        return await context.Users.AsNoTracking().FirstOrDefaultAsync(e => e.Email == email, CancellationToken.None);
    }
}