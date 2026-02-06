using Application.Branch.Command.Create;
using Application.Branch.Command.Delete;
using Application.Branch.Command.Update;
using Application.Branch.Queries.GetAll;
using Application.Branch.Queries.GetById;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers.V1
{
    [Route("api/v1/[controller]")]
    [ApiController]
    public class BranchsController(IMediator mediator) : ControllerBase
    {
        /// <summary>
        /// Create Branch
        /// </summary>
        [HttpPost]
        public async Task<IActionResult> Create(
            [FromBody] CreateBranchRequest request,
            CancellationToken cancellationToken)
        {
            var command = request.ToCommand();

            var result = await mediator.Send(command, cancellationToken);

            if (result.IsFailure)
                return BadRequest(new { error = result.Error });

            return Ok();
        }
        
        /// <summary>
        /// Returns all Branchs
        /// </summary>
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
        {
            var branchs = await mediator.Send(
                new GetAllBrachQuery(),
                cancellationToken
            );
       
            return Ok(branchs);
        }
        
        /// <summary>
        /// Returns an branch by id
        /// </summary>
        [HttpGet("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> GetById(
            Guid id,
            CancellationToken cancellationToken)
        {
            var branch = await mediator.Send(
                new GetByIdBranchQuery(id),
                cancellationToken
            );

            if (branch is null)
                return NotFound();

            return Ok(branch);
        }
        
        
        /// <summary>
        /// Updates an branch
        /// </summary>
        [HttpPut("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Update(
            Guid id,
            [FromBody] UpdateBranchRequest request,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                request.ToCommand(id),
                cancellationToken
            );

            if (result.IsFailure)
                return NotFound();

            return Ok();
        }
        
        /// <summary>
        /// Deletes an branch
        /// </summary>
        [HttpDelete("{id:guid}")]
        [Authorize]
        public async Task<IActionResult> Delete(
            Guid id,
            CancellationToken cancellationToken)
        {
            var result = await mediator.Send(
                new DeleteBranchCommand(id),
                cancellationToken
            );

            if (result.IsFailure)
                return NotFound(result.Error);

            return NoContent();
        }
    }
}
