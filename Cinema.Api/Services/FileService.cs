namespace Cinema.Api.Services;

public class FileService : IFileService
{
    private readonly IWebHostEnvironment _env;

    public FileService(IWebHostEnvironment env)
    {
        _env = env;
    }

    public async Task<string> SaveFileAsync(IFormFile file, string folderName)
    {
        
        var uploadsFolder = Path.Combine(_env.WebRootPath, "uploads", folderName);

        
        if (!Directory.Exists(uploadsFolder))
            Directory.CreateDirectory(uploadsFolder);

        
        var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
        var filePath = Path.Combine(uploadsFolder, fileName);

        
        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        
        return $"/uploads/{folderName}/{fileName}";
    }

    public void DeleteFile(string filePath, string folderName)
    {
        if (string.IsNullOrEmpty(filePath)) return;

        var fileName = Path.GetFileName(filePath);
        var fullPath = Path.Combine(_env.WebRootPath, "uploads", folderName, fileName);

        if (File.Exists(fullPath))
        {
            File.Delete(fullPath);
        }
    }
}