using Application.Branch.Command.Create;
using Application.Branch.Command.Delete;
using Application.Branch.Command.Update;
using Application.Branch.Queries.GetAll;
using Application.Branch.Queries.GetById;
using Application.Client.Command.Create;
using Application.Client.Command.Delete;
using Application.Client.Command.Update;
using Application.Client.Queries.GetAll;
using Application.Client.Queries.GetById;
using Application.Order.Command.Create;
using Application.Order.Command.Delete;
using Application.Order.Command.Update;
using Application.Order.Queries.GetAll;
using Application.Order.Queries.GetById;
using Application.Product.Command.Create;
using Application.Product.Command.Delete;
using Application.Product.Command.Update;
using Application.Product.Queries.GetAll;
using Application.Product.Queries.GetById;
using Application.Security;
using Application.User.Command.Create;
using Application.User.Command.Delete;
using Application.User.Command.Update;
using Application.User.Queries;
using Application.User.Queries.GetAll;
using Application.User.Queries.GetAuthentication;
using Application.User.Queries.GetById;
using Application.Validator;
using Dominio.Contracts;
using Microsoft.Extensions.DependencyInjection;
using FluentValidation.AspNetCore;
using MediatR;

namespace Application;

public static class ApplicationModule
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddValidation();
        services.AddMediator();
        services.AddPasswordValidator();
        services.AddJwtToken();
        return services;
    }

    private static IServiceCollection AddPasswordValidator(this IServiceCollection services)
    {
        services.AddScoped<IPasswordValidator, PasswordValidator>();
 
        return services;
    }
    
    private static IServiceCollection AddJwtToken(this IServiceCollection services)
    {
        services.AddScoped<ITokenService, JwtTokenService>();
       
        return services;
    }
    
    private static IServiceCollection AddValidation(this IServiceCollection services)
    {
        
        services.AddFluentValidation(config =>
        {
            config.RegisterValidatorsFromAssemblyContaining<CreateBranchRequestValidator>();
            config.RegisterValidatorsFromAssemblyContaining<CreateClientRequestValidator>();
            config.RegisterValidatorsFromAssemblyContaining<CreateProductRequestValidator>();
            config.RegisterValidatorsFromAssemblyContaining<CreateUserRequestValidator>();
            
            config.RegisterValidatorsFromAssemblyContaining<UpdateBranchRequestValidator>();
            config.RegisterValidatorsFromAssemblyContaining<UpdateClientRequestValidator>();
            config.RegisterValidatorsFromAssemblyContaining<UpdateProductRequestValidator>();
            config.RegisterValidatorsFromAssemblyContaining<UpdateUserRequestValidator>();
            config.RegisterValidatorsFromAssemblyContaining<CreateLoginRequestValidator>();
            config.DisableDataAnnotationsValidation = true;
        });
        
        services.AddTransient(
            typeof(IPipelineBehavior<,>),
            typeof(ValidationBehavior<,>)
        );
        
        return services;
    }
    private static IServiceCollection AddMediator(this IServiceCollection services)
    {
       
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<CreateClientCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<UpdateClientCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<DeleteClientCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetAllClientQuery>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetClientByIdQuery>());
        
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<CreateBranchCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<UpdateBranchCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<DeleteBranchCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetAllBrachQuery>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetByIdBranchQuery>());
        
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<CreateProductCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<UpdateProductCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<DeleteProductCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetAllProductQuery>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetProductByIdQuery>());
        
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<CreateUserCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<UpdateUserCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<DeleteUserCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetAllUserQuery>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetUserByIdQuery>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetAuthenticationQuery>());
        
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<CreateOrderCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<UpdateOrderCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<DeleteUserCommand>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetOrderByIdQuery>());
        services.AddMediatR(o => o.RegisterServicesFromAssemblyContaining<GetAllOrderQuery>());
        
         services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(CreateClientCommand).Assembly));
     
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(UpdateClientCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(DeleteClientCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetAllClientQuery).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(CreateBranchCommand).Assembly));
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(UpdateBranchCommand).Assembly));
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(DeleteBranchCommand).Assembly));
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetAllBrachQuery).Assembly));
      
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetByIdBranchQuery).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(CreateProductCommand).Assembly));
     
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(UpdateProductCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(DeleteProductCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetAllProductQuery).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetProductByIdQuery).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(CreateUserCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(UpdateUserCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(DeleteUserCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetAllUserQuery).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetUserByIdQuery).Assembly));

        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetAuthenticationQuery).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(CreateOrderCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(UpdateOrderCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(DeleteOrderCommand).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetAllOrderQuery).Assembly));
        
        services.AddMediatR(cfg =>
            cfg.RegisterServicesFromAssembly(typeof(GetOrderByIdQuery).Assembly));
      
        return services;

    }
}