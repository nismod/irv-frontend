/** Triggers a browser download for a text file. */
export function downloadTextFile(content: string, filename: string, mimeType = 'text/csv'): void {
  const element = document.createElement('a');
  const file = new Blob([content], { type: mimeType });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  element.remove();
  URL.revokeObjectURL(element.href);
}
