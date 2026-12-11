using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Identity;
using WebApplication1.models;
using Microsoft.EntityFrameworkCore;
using WebApplication1.data;
using WebApplication1.Features.Blogposts.Create;
using WebApplication1.Features.Blogposts.Delete;
using WebApplication1.Features.Blogposts.GetAll;
using WebApplication1.Features.Blogposts.GetById;
using WebApplication1.Features.Blogposts.Update;
using WebApplication1.Features.Projects.Create;
using WebApplication1.Features.Projects.Delete;
using WebApplication1.Features.Projects.GetAll;
using WebApplication1.Features.Projects.GetById;
using WebApplication1.Features.Projects.Update;
using WebApplication1.Features.Auth.Register;
using WebApplication1.data.Seed;
using WebApplication1.Features.Auth.Login;
using WebApplication1.Features.Auth.Session;

var builder = WebApplication.CreateBuilder(args);

// Azure terminates HTTPS at ingress; the API is reachable only inside its environment.
var requireHttpsCookies = builder.Configuration.GetValue<bool>("Security:RequireHttpsCookies");
var csrfEnabled = builder.Configuration.GetValue("Security:CsrfEnabled",
    !builder.Environment.IsEnvironment("Testing"));

builder.Services.AddAntiforgery(options =>
{
    options.HeaderName = "X-CSRF-TOKEN";
    options.Cookie.HttpOnly = true;
    options.Cookie.SameSite = SameSiteMode.Strict;
    options.Cookie.SecurePolicy = requireHttpsCookies
        ? CookieSecurePolicy.Always : CookieSecurePolicy.SameAsRequest;
});

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        sql => sql.EnableRetryOnFailure()
    )
);

builder.Services.AddIdentityCore<User>()
    .AddRoles<IdentityRole>()
    .AddSignInManager()
    .AddEntityFrameworkStores<AppDbContext>();

builder.Services
    .AddAuthentication(IdentityConstants.ApplicationScheme)
    .AddIdentityCookies();


builder.Services.ConfigureApplicationCookie(options =>
{
    options.Cookie.HttpOnly = true;
    options.Cookie.SameSite = SameSiteMode.Lax;
    options.Cookie.SecurePolicy = requireHttpsCookies
        ? CookieSecurePolicy.Always : CookieSecurePolicy.SameAsRequest;
    options.Events.OnRedirectToLogin = context =>
    {
        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
        return Task.CompletedTask;
    };

    options.Events.OnRedirectToAccessDenied = context =>
    {
        context.Response.StatusCode = StatusCodes.Status403Forbidden;
        return Task.CompletedTask;
    };
});


builder.Services.AddAuthorizationBuilder()
    .AddPolicy("CanEditPortfolio", policy =>
        policy.RequireRole("Editor", "Admin"));

// Add services to the container.

builder.Services.AddControllers();

builder.Services.AddOpenApi();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    app.UseSwagger();
    app.UseSwaggerUI();
}

// Only enable this for an internal API behind HTTPS-only public ingress.
if (requireHttpsCookies)
{
    app.Use(async (context, next) =>
    {
        context.Request.Scheme = "https";
        await next(context);
    });
}

if (app.Configuration.GetValue("HttpsRedirection:Enabled", true))
{
    app.UseHttpsRedirection();
}

app.UseAuthentication();

app.UseAuthorization();

// Validate antiforgery tokens for all unsafe HTTP methods, including login/logout.
if (csrfEnabled)
{
    app.Use(async (context, next) =>
    {
        var method = context.Request.Method;
        if (!HttpMethods.IsGet(method) && !HttpMethods.IsHead(method) &&
            !HttpMethods.IsOptions(method) && !HttpMethods.IsTrace(method))
        {
            var antiforgery = context.RequestServices.GetRequiredService<IAntiforgery>();
            try
            {
                await antiforgery.ValidateRequestAsync(context);
            }
            catch (AntiforgeryValidationException)
            {
                context.Response.StatusCode = StatusCodes.Status400BadRequest;
                await context.Response.WriteAsJsonAsync(new { error = "Invalid CSRF token." });
                return;
            }
        }
        await next(context);
    });
}

app.MapGet("/auth/csrf", (HttpContext context, IAntiforgery antiforgery) =>
{
    var tokens = antiforgery.GetAndStoreTokens(context);
    context.Response.Headers.CacheControl = "no-store";
    return Results.Ok(new { token = tokens.RequestToken });
}).AllowAnonymous();

app.MapControllers();

// PROJECTS //

GetAllProjectsEndpoint.MapEndpoint(app);
GetProjectByIdEndpoint.MapEndpoint(app);
CreateProjectEndpoint.MapEndpoint(app);
UpdateProjectEndpoint.MapEndpoint(app);
DeleteProjectEndpoint.MapEndpoint(app);

// BLOGPOSTS //
GetAllBlogpostsEndpoint.MapEndpoint(app);
GetBlogpostByIdEndpoint.MapEndpoint(app);
CreateBlogpostEndpoint.MapEndpoint(app);
UpdateBlogpostEndpoint.MapEndpoint(app);
DeleteBlogpostEndpoint.MapEndpoint(app);

// Authentication //
RegisterEndpoint.MapEndpoint(app);

// Login //
LoginEndpoint.MapEndpoint(app);
SessionEndpoint.MapEndpoint(app);


if (app.Environment.IsEnvironment("Testing"))
{
using var scope = app.Services.CreateScope();

var db = scope.ServiceProvider
    .GetRequiredService<AppDbContext>();

await db.Database.EnsureCreatedAsync();
}

// Opt-in migrations for Docker Compose and Azure SQL.
if (!app.Environment.IsEnvironment("Testing") &&
    app.Configuration.GetValue<bool>("Database:ApplyMigrations"))
{
    using var scope = app.Services.CreateScope();
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.MigrateAsync();
}

await RoleSeeder.SeedAsync(app.Services);

app.Run();

public partial class Program
{
}
