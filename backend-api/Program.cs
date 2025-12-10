using Microsoft.Azure.Cosmos;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

// Bind Cosmos options
builder.Services.Configure<CosmosOptions>(builder.Configuration.GetSection("Cosmos"));
builder.Services.AddSingleton<CosmosClient>(sp =>
{
    var opts = sp.GetRequiredService<IOptions<CosmosOptions>>().Value;
    return new CosmosClient(opts.Endpoint, opts.Key);
});
builder.Services.AddSingleton<ProductRepository>();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();
app.UseCors();

app.MapGet("/", () => Results.Redirect("/swagger"));

app.MapGet("/api/products", async (ProductRepository repo) =>
{
    var items = await repo.GetAllAsync();
    return Results.Ok(items);
});

app.MapGet("/api/products/{id}", async (string id, ProductRepository repo) =>
{
    var item = await repo.GetByIdAsync(id);
    return item is null ? Results.NotFound() : Results.Ok(item);
});

app.MapPost("/api/products", async (Product product, ProductRepository repo) =>
{
    var created = await repo.CreateAsync(product);
    return Results.Created($"/api/products/{created.Id}", created);
});

app.MapPut("/api/products/{id}", async (string id, Product product, ProductRepository repo) =>
{
    if (id != product.Id && !string.IsNullOrEmpty(product.Id))
        return Results.BadRequest("ID mismatch");

    product.Id = id;
    var updated = await repo.UpdateAsync(product);
    return updated is null ? Results.NotFound() : Results.Ok(updated);
});

app.MapDelete("/api/products/{id}", async (string id, ProductRepository repo) =>
{
    var deleted = await repo.DeleteAsync(id);
    return deleted ? Results.NoContent() : Results.NotFound();
});

app.Run();

public class CosmosOptions
{
    public string Endpoint { get; set; } = "";
    public string Key { get; set; } = "";
    public string DatabaseId { get; set; } = "SampleDemo";
    public string ContainerId { get; set; } = "Products";
}