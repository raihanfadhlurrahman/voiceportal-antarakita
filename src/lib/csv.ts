function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = value == null ? "" : String(value);
  // Mencegah CSV formula injection di Excel/Sheets
  const safeStr = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safeStr)) {
    return `"${safeStr.replace(/"/g, '""')}"`;
  }
  return safeStr;
}

export function toCsv<T extends Record<string, unknown>>(
  rows: T[],
  columns: { key: keyof T; header: string }[]
): string {
  const headerLine = columns.map((col) => escapeCsvCell(col.header)).join(",");
  const dataLines = rows.map((row) =>
    columns
      .map((col) =>
        escapeCsvCell(row[col.key] as string | number | boolean | null | undefined)
      )
      .join(",")
  );

  return [headerLine, ...dataLines].join("\r\n");
}
