using Application.Product.Command.Create;
using Application.Product.Command.Delete;
using Application.Product.Command.Update;
using Application.Product.Queries.GetAll;
using Application.Product.Queries.GetById;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers.V1
{
    [Route("api/v1/[controller]")]
    [ApiController]
    public class ProductsController(IMediator mediator) : ControllerBase
    {
        /// <summary>
        /// Create products
        /// </summary>
        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] CreateProductRequest request,
            CancellationToken cancellationToken)
        {
            var command = request.ToCommand();

            var result = await mediator.Send(command, cancellationToken);
            if (result.IsSuccess)
                return Ok();

            return BadRequest(result.Error);
        }
        
        /// <summary>
        /// Returns all products
        /// </summary>
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
        {
            var products = await mediator.Send(
                new GetAllProductQuery(),
                cancellationToken
            );
       
            return Ok(products);
        }
        
        /// <summary>
        /// Returns an product by id
        /// </summary>
        [HttpGet("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> GetById(
            Guid id,
            CancellationToken cancellationToken)
        {
            var product = await mediator.Send(
                new GetProductByIdQuery(id),
                cancellationToken
            );

            if (product is null)
                return NotFound();

            return Ok(product);
        }
        
        
        /// <summary>
        /// Updates an product
        /// </summary>
        [HttpPut("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Update(
            Guid id,
            [FromBody] UpdateProductRequest request,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                request.ToCommand(id),
                cancellationToken
            );

            if (result.IsFailure )
                return BadRequest(result.Error);

            return Ok();
        }
        
        /// <summary>
        /// Deletes an product
        /// </summary>
        [HttpDelete("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Delete(
            Guid id,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                new DeleteProductCommand(id),
                cancellationToken
            );

            if (result.IsFailure)
                return NotFound(result.Error);

            return NoContent();
        }
        
    }
   
}
