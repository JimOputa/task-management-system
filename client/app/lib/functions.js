export function formatDateToDDMMMYY(dateStr) {
  const date = new Date(dateStr);
  const day = String(date.getUTCDate()).padStart(2, '0');
  const monthIndex = date.getUTCMonth();
  const year = String(date.getUTCFullYear()).slice(-2);

  const monthAbbr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${day}-${monthAbbr[monthIndex]}-${year}`;
}
