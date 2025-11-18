export interface CsvParseOptions<T> {
  delimiter?: string;
  skipHeader?: boolean;
  requiredColumns?: number;
  autoDetectDelimiter?: boolean;
  mapper: (columns: string[], rowIndex: number) => T | null;
}

function detectDelimiter(headerRow: string, expectedColumns?: number): string {
  const possibleDelimiters = [';', ',', '\t', '|'];

  if (expectedColumns) {
    // Try to find delimiter that gives expected column count
    for (const delimiter of possibleDelimiters) {
      const columns = headerRow.split(delimiter);
      if (columns.length === expectedColumns) {
        return delimiter;
      }
    }
  }

  // Fallback: use delimiter with highest occurrence
  let maxCount = 0;
  let detectedDelimiter = ';';

  for (const delimiter of possibleDelimiters) {
    const count = (headerRow.match(new RegExp(`\\${delimiter}`, 'g')) || [])
      .length;
    if (count > maxCount) {
      maxCount = count;
      detectedDelimiter = delimiter;
    }
  }

  return detectedDelimiter;
}

export function parseCsv<T>(
  file: Express.Multer.File,
  options: CsvParseOptions<T>,
): T[] {
  const {
    delimiter: providedDelimiter,
    skipHeader = true,
    requiredColumns = 0,
    autoDetectDelimiter = false,
    mapper,
  } = options;

  const csvData = file.buffer.toString('utf-8');
  const rows = csvData.split('\n');
  const results: T[] = [];

  if (rows.length === 0) {
    return results;
  }

  // Determine delimiter
  let delimiter = providedDelimiter || ';';
  if (autoDetectDelimiter) {
    delimiter = detectDelimiter(rows[0], requiredColumns);
    console.log(`Auto-detected delimiter: "${delimiter}"`);
  }

  const startIndex = skipHeader ? 1 : 0;

  for (let i = startIndex; i < rows.length; i++) {
    const row = rows[i].trim();

    if (row) {
      const columns = row.split(delimiter).map((col) => col.trim());

      if (requiredColumns > 0 && columns.length < requiredColumns) {
        console.warn(
          `Skipping row ${i + 1}: insufficient columns (expected ${requiredColumns}, got ${columns.length})`,
        );
        continue;
      }

      try {
        const mappedData = mapper(columns, i);
        if (mappedData) {
          results.push(mappedData);
        }
      } catch (error) {
        console.warn(`Skipping row ${i + 1}: mapping error -`, error);
      }
    }
  }

  return results;
}
