using Application.Order.Command.Create;
using Application.Order.Command.Delete;
using Application.Order.Command.Update;
using Application.Order.Queries.GetAll;
using Application.Order.Queries.GetById;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers.V1
{
    [Route("api/v1/[controller]")]
    [ApiController]
    public class OrdersController(IMediator mediator) : ControllerBase
    {
        /// <summary>
        /// Create Order
        /// </summary>
        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] CreateOrderRequest request,
            CancellationToken cancellationToken)
        {
            var command = request.ToCommand();

            var result = await mediator.Send(command, cancellationToken);
            if (result.IsSuccess)
                return Ok();
            else
                return BadRequest(result.Error);
        }

        /// <summary>
        /// Returns all orders
        /// </summary>
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
        {
            var orders = await mediator.Send(
                new GetAllOrderQuery(),
                cancellationToken
            );

            return Ok(orders);
        }

        /// <summary>
        /// Returns an Orders by id
        /// </summary>
        [HttpGet("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> GetById(
            Guid id,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                new GetOrderByIdQuery(id),
                cancellationToken
            );

            if (result.IsFailure)
                return NotFound();

            return Ok(result.Value);
        }


        /// <summary>
        /// Update an orders
        /// </summary>
        [HttpPut("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Update(
            Guid id,
            [FromBody] UpdateOrderRequest request,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                request.ToCommand(id),
                cancellationToken
            );

            if (result.IsFailure)
                return BadRequest(result.Error);

            return Ok();
        }

        /// <summary>
        /// Deletes an orders
        /// </summary>
        [HttpDelete("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Delete(
            Guid id,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                new DeleteOrderCommand(id),
                cancellationToken
            );

            if (result.IsFailure)
                return NotFound(result.Error);

            return NoContent();
        }
    }
}