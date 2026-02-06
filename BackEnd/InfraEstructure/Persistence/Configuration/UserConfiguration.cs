using Dominio.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InfraEstructure.Persistence.Configuration;

public class UserConfiguration: IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder.HasKey(e => e.Id);
        
        builder
            .Property(e => e.Email)
            .IsRequired()
            .HasMaxLength(255);
        
        builder
            .Property(e => e.Password)
            .IsRequired()
            .HasMaxLength(100);

        builder
            .HasIndex(e => e.Email)
            .IsUnique();
    }
}