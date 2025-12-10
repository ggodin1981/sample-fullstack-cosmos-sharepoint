using Microsoft.Graph;
using Microsoft.Graph.Models;

namespace Integrations
{
    public class SharePointService
{
    private readonly GraphServiceClient _graph;

    public SharePointService(GraphServiceClient graph)
    {
        _graph = graph;
    }
   
    public async Task<IList<DriveItem>> GetTopDocumentsAsync(string siteId, string driveId)
    {
        
        await Task.CompletedTask;

        return new List<DriveItem>
        {
            new DriveItem
            {
                Id = "doc-001",
                Name = "CompanyProfile.docx",
                WebUrl = "https://sharepoint.local/sample/CompanyProfile.docx",
                LastModifiedDateTime = DateTimeOffset.UtcNow.AddDays(-2)
            },
            new DriveItem
            {
                Id = "doc-002",
                Name = "ProjectPlan.xlsx",
                WebUrl = "https://sharepoint.local/sample/ProjectPlan.xlsx",
                LastModifiedDateTime = DateTimeOffset.UtcNow.AddDays(-10)
            }
        };
    }
}
}
