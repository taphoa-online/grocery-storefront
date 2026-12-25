/** Ma trận mã QR → thuộc tính `d` của SVG. Các ô đen liền nhau trên một hàng gộp thành một hình chữ nhật. */
export function qrPath(rows: readonly (readonly boolean[])[]): string {
  return rows
    .flatMap((row, y) =>
      row.map((dark, x) => {
        if (!dark || row[x - 1]) return ""
        const end = row.indexOf(false, x)
        const width = (end === -1 ? row.length : end) - x
        return `M${x} ${y}h${width}v1h-${width}z`
      })
    )
    .join("")
}
