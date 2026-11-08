import { fmt } from "../services/format";
import { Download } from "lucide-react";
import { useTranslation } from "../i18n/useTranslation";

// Collapsible accessible table with the exact numbers behind a chart.
export default function DataTable({ columns, rows, caption, decimals = 1 }) {
  const { text } = useTranslation();
  if (!rows?.length) return null;
  const cell = (c, r, i) => (c.text ? c.text(r) : i === 0 ? text(r[c.key]) : fmt(r[c.key], decimals));
  const downloadCsv = () => {
    const esc = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
    const csv = [columns.map((c) => esc(text(c.label))).join(","), ...rows.map((r) => columns.map((c, i) => esc(c.text || i === 0 ? cell(c, r, i) : r[c.key] ?? "")).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${String(caption).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <details className="table-details">
      <summary>{text("Ver tabla de datos")}</summary>
      <button type="button" className="btn-ghost" style={{ marginTop: 6 }} onClick={downloadCsv}><Download size={14} aria-hidden="true" /> {text("Descargar CSV")}</button>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={text(caption)}>
        <table className="data-table">
          <caption className="sr-only">{text(caption)}</caption>
          <thead>
            <tr>{columns.map((c, i) => <th key={c.key} scope="col" className={i ? "num" : undefined}>{text(c.label)}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>
                {columns.map((c, i) => (
                  <td key={c.key} className={i ? "num" : undefined}>{c.text ? c.text(r) : i === 0 ? text(r[c.key]) : fmt(r[c.key], decimals)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
