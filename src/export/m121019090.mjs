// Tab-separated export: one line per note, `<id>\t<title>\t<tags joined by ";">`.

/** One line per row, in their order, joined by newlines with no trailing newline; an empty list gives "". */
export function format(rows) {
  return rows.map((r) => `${r.id}\t${r.title}\t${r.tags.join(";")}`).join("\n");
}
