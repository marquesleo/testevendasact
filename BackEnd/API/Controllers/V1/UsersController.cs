using Application.User.Command.Create;
using Application.User.Command.Delete;
using Application.User.Command.Update;
using Application.User.Queries.GetAll;
using Application.User.Queries.GetById;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers.V1
{
    [Route("api/v1/[controller]")]
    [ApiController]
    public class UsersController(IMediator mediator) : ControllerBase
    {
        /// <summary>
        /// Create user
        /// </summary>
        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] CreateUserRequest request,
            CancellationToken cancellationToken)
        {
            var command = request.ToCommand();

            var result = await mediator.Send(command, cancellationToken);
   
            return Ok(result);
        }
        
        /// <summary>
        /// Returns all users
        /// </summary>
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
        {
            var clients = await mediator.Send(
                new GetAllUserQuery(),
                cancellationToken
            );
       
            return Ok(clients);
        }
        
        /// <summary>
        /// Returns an user by id
        /// </summary>
        [HttpGet("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> GetById(
            Guid id,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                new GetUserByIdQuery(id),
                cancellationToken
            );

            if (result.IsFailure)
                return NotFound(result.Error);

            return Ok(result.Value);
        }
        
        
        /// <summary>
        /// Updates an user
        /// </summary>
        [HttpPut("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Update(
            Guid id,
            [FromBody] UpdateUserRequest request,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                request.ToCommand(id),
                cancellationToken
            );

            if (result.IsFailure )
                return BadRequest(result.Error);

            return Ok(result);
        }
        
        /// <summary>
        /// Delete an user
        /// </summary>
        [HttpDelete("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Delete(
            Guid id,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                new DeleteUserCommand(id),
                cancellationToken
            );

            if (result.IsFailure)
                return NotFound(result.Error);

            return NoContent();
        }
    }
}
