using CsvHelper;
using Microsoft.AspNetCore.Mvc;
using NPOI.HSSF.UserModel;
using NPOI.SS.UserModel;
using NPOI.XSSF.UserModel;
using System.Data;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Threading.Tasks;
using System.Xml;

using Newtonsoft.Json;

[ApiController]
[Route("api/[controller]")]
public class UploadController : ControllerBase
{
    [HttpPost("csv-to-json")]
    public async Task<IActionResult> ConvertCsvToJson(IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded.");

        // Read the uploaded file into a StreamReader
        using var reader = new StreamReader(file.OpenReadStream());
        using var csv = new CsvReader(reader, CultureInfo.InvariantCulture);

        // Parse all records as dynamic objects
        var records = csv.GetRecords<dynamic>().ToList();

        // Convert to JSON
        string json = System.Text.Json.JsonSerializer.Serialize(records, new JsonSerializerOptions
        {
            WriteIndented = true
        });

        return Ok(json);
    }
    [HttpPost("xlsx-to-json")]
    public async Task<IActionResult> ConvertXlsxToJson(IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded.");

        // Determine file extension
        string extension = Path.GetExtension(file.FileName).ToLower();

        IWorkbook workbook;
        using (var stream = new MemoryStream())
        {
            await file.CopyToAsync(stream);
            stream.Position = 0;

            if (extension == ".xls")
                workbook = new HSSFWorkbook(stream); // old Excel 97-2003
            else if (extension == ".xlsx")
                workbook = new XSSFWorkbook(stream); // Excel 2007+
            else
                return BadRequest("Invalid file type.");
        }

        // Read the first sheet
        ISheet sheet = workbook.GetSheetAt(0);

        // Convert sheet to DataTable
        DataTable dt = new DataTable(sheet.SheetName);

        // Read header row
        IRow headerRow = sheet.GetRow(0);
        int cellCount = headerRow.LastCellNum;
        for (int i = 0; i < cellCount; i++)
        {
            dt.Columns.Add(headerRow.GetCell(i)?.ToString());
        }

        // Read data rows
        for (int i = 1; i <= sheet.LastRowNum; i++)
        {
            IRow row = sheet.GetRow(i);
            if (row == null) continue;

            DataRow dataRow = dt.NewRow();
            for (int j = 0; j < cellCount; j++)
            {
                dataRow[j] = row.GetCell(j)?.ToString();
            }
            dt.Rows.Add(dataRow);
        }

        // Convert DataTable → JSON
        string json = JsonConvert.SerializeObject(dt, Newtonsoft.Json.Formatting.Indented);
        return Ok(json);

    }

}



