using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace InfraEstructure.Persistence;

public static class DbInitializer
{
    public static async Task AddAsync(IServiceProvider services)
    {
        try
        {
            using var scope = services.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

            await context.Database.MigrateAsync();

            if (!await context.Branches.AnyAsync())
            {
                var branch = new Dominio.Entities.Branch()
                {
                    Id = Guid.NewGuid(),
                    Name = "FILIAL A"
                };
                context.Branches.Add(branch);
                await context.SaveChangesAsync();
            }
            
            if (!await context.Clients.AnyAsync())
            {
                var client = new Dominio.Entities.Client()
                {
                    Id = Guid.NewGuid(),
                    Name = "JOAO", 
                    Email = "joao@gmail.com",
                    Phone = "(22)9999-5555",
                    CPF = "94294578025"
                };
                context.Clients.Add(client);
                await context.SaveChangesAsync();
            }
            
            
            if (!await context.Products.AnyAsync())
            {
                var product = new Dominio.Entities.Product()
                {
                    Id = Guid.NewGuid(),
                    Name = "TENIS NIKE",
                };
                context.Products.Add(product);
                product = new Dominio.Entities.Product()
                {
                    Id = Guid.NewGuid(),
                    Name = "CAMISA LACOSTE"
                };
                context.Products.Add(product);
                product = new Dominio.Entities.Product()
                {
                    Id = Guid.NewGuid(),
                    Name = "CAMISA NIKE"
                };
                context.Products.Add(product);
                
                product = new Dominio.Entities.Product()
                {
                    Id = Guid.NewGuid(),
                    Name = "TENIS ADIDAS"
                };
                context.Products.Add(product);
                await context.SaveChangesAsync();
            }

            if (!await context.Users.AnyAsync())
            {
                var user = new Dominio.Entities.User()
                {
                    Id = Guid.NewGuid(),
                    Email = "leo_marquesilva@hotmail.com",
                    Password = BCrypt.Net.BCrypt.HashPassword("123456")
                };
                context.Users.Add(user);
                await context.SaveChangesAsync();
            }
            
        }
        catch (Exception e)
        {
            Console.WriteLine(e);
            throw;
        }
        
       
    }
}