using Application.Client.Command.Create;
using Application.Client.Command.Delete;
using Application.Client.Command.Update;
using Application.Client.Queries.GetAll;
using Application.Client.Queries.GetById;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers.V1
{
    [Route("api/v1/[controller]")]
    [ApiController]
    public class ClientsController(IMediator mediator) : ControllerBase
    {
    /// <summary>
        /// Create client
        /// </summary>
        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] CreateClientRequest request,
            CancellationToken cancellationToken)
        {
            var command = request.ToCommand();

            var result = await mediator.Send(command, cancellationToken);
   
            return Ok();
        }
        
        /// <summary>
        /// Returns all clients
        /// </summary>
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
        {
            var clients = await mediator.Send(
                new GetAllClientQuery(),
                cancellationToken
            );
       
            return Ok(clients);
        }
        
        /// <summary>
        /// Returns an client by id
        /// </summary>
        [HttpGet("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> GetById(
            Guid id,
            CancellationToken cancellationToken)
        {
            var client = await mediator.Send(
                new GetClientByIdQuery(id),
                cancellationToken
            );

            if (client is null)
                return NotFound();

            return Ok(client);
        }
        
        
        /// <summary>
        /// Updates an client
        /// </summary>
        [HttpPut("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Update(
            Guid id,
            [FromBody] UpdateClientRequest request,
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
        /// Deletes an client
        /// </summary>
        [HttpDelete("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Delete(
            Guid id,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                new DeleteClientCommand(id),
                cancellationToken
            );

            if (result.IsFailure)
                return NotFound(result.Error);

            return NoContent();
        }
        
    }
}
