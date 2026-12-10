// m121018370 export format: one line per note, `<id>\t<title>\t<tags joined by ;>`.
// Titles and tags are printed as stored, with no escaping.
export function format(rows) {
  return rows.map((row) => `${row.id}\t${row.title}\t${(row.tags ?? []).join(";")}`).join("\n");
}
