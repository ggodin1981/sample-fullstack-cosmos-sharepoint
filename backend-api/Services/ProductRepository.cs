using Microsoft.Azure.Cosmos;
using Microsoft.Azure.Cosmos.Linq;   // 👈 important
using Microsoft.Extensions.Options;

public class ProductRepository
{
    private readonly Container _container;

    public ProductRepository(CosmosClient client, IOptions<CosmosOptions> options)
    {
        var opts = options.Value;

        var dbResponse = client.CreateDatabaseIfNotExistsAsync(opts.DatabaseId)
            .GetAwaiter().GetResult();

        var containerResponse = dbResponse.Database.CreateContainerIfNotExistsAsync(
                opts.ContainerId,
                "/id")
            .GetAwaiter().GetResult();

        _container = containerResponse.Container;
    }

    public async Task<IReadOnlyList<Product>> GetAllAsync()
    {
        // basic LINQ query
        var queryable = _container.GetItemLinqQueryable<Product>();

        using var iterator = queryable.ToFeedIterator();
        var results = new List<Product>();

        while (iterator.HasMoreResults)
        {
            var response = await iterator.ReadNextAsync();
            results.AddRange(response);
        }

        return results
            .OrderByDescending(p => p.CreatedAt)
            .ToList();
    }

    public async Task<Product?> GetByIdAsync(string id)
    {
        try
        {
            var response = await _container.ReadItemAsync<Product>(id, new PartitionKey(id));
            return response.Resource;
        }
        catch (CosmosException ex) when (ex.StatusCode == System.Net.HttpStatusCode.NotFound)
        {
            return null;
        }
    }

    public async Task<Product> CreateAsync(Product product)
    {
        product.CreatedAt = DateTime.UtcNow;
        product.UpdatedAt = DateTime.UtcNow;

        var response = await _container.CreateItemAsync(product, new PartitionKey(product.Id));
        return response.Resource;
    }

    public async Task<Product?> UpdateAsync(Product product)
    {
        var existing = await GetByIdAsync(product.Id);
        if (existing is null) return null;

        product.CreatedAt = existing.CreatedAt;
        product.UpdatedAt = DateTime.UtcNow;

        var response = await _container.UpsertItemAsync(product, new PartitionKey(product.Id));
        return response.Resource;
    }

    public async Task<bool> DeleteAsync(string id)
    {
        try
        {
            await _container.DeleteItemAsync<Product>(id, new PartitionKey(id));
            return true;
        }
        catch (CosmosException ex) when (ex.StatusCode == System.Net.HttpStatusCode.NotFound)
        {
            return false;
        }
    }
}
