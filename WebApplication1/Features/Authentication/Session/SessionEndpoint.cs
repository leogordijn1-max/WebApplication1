using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using WebApplication1.models;

namespace WebApplication1.Features.Auth.Session;

public static class SessionEndpoint
{
    public static void MapEndpoint(WebApplication app)
    {
        app.MapGet("/auth/me", (ClaimsPrincipal user, HttpContext context) =>
        {
            context.Response.Headers.CacheControl = "no-store";
            return Results.Ok(new
            {
                email = user.Identity?.Name,
                roles = user.FindAll(ClaimTypes.Role).Select(role => role.Value).ToArray()
            });
        }).RequireAuthorization();

        app.MapPost("/auth/logout", async (SignInManager<User> signInManager) =>
        {
            await signInManager.SignOutAsync();
            return Results.NoContent();
        }).RequireAuthorization();
    }
}
