// Makes a CSV file of the register (opens in Excel) and downloads it.
// Used on the Overview and Register pages.
export function downloadCsv(rows, messageFor) {
  const header = ["No.", "Name", "Registration ID", "Date", "Time", "Message"];
  const lines = rows.map((r) => {
    const d = new Date(r.time);
    const date = d.toLocaleDateString("en-GB", { timeZone: "Africa/Freetown" });
    const time = d.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Freetown",
    });
    return [r.no, r.name, r.regId, date, time, messageFor(r.name) || "None"];
  });
  // Wrap every cell in quotes so commas in names don't break the columns
  const csv = [header, ...lines]
    .map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "farewell-register.csv";
  a.click();
  URL.revokeObjectURL(url);
}
