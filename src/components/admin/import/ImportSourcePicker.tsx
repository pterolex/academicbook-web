import type { ImportSource } from "@/hooks/useImport";

export function ImportSourcePicker({
  source,
  onChange,
  defaultUrl,
  disabled,
}: {
  source: ImportSource;
  onChange: (source: ImportSource) => void;
  defaultUrl: string;
  // While a run is going: its report must match the source on screen.
  disabled: boolean;
}) {
  return (
    <fieldset className="space-y-4" disabled={disabled}>
      <div className="flex gap-3 text-sm">
        <label className="flex items-center gap-1" htmlFor="import-url">
          <input
            checked={source.kind === "url"}
            id="import-url"
            onChange={() => onChange({ kind: "url", url: defaultUrl })}
            type="radio"
          />
          URL (Google Sheets / link)
        </label>
        <label className="flex items-center gap-1" htmlFor="import-file">
          <input
            checked={source.kind === "file"}
            id="import-file"
            onChange={() => onChange({ file: null, kind: "file" })}
            type="radio"
          />
          Файл
        </label>
      </div>

      {source.kind === "url" ? (
        <div className="space-y-2">
          <input
            className="w-full border px-2 py-1 text-sm"
            onChange={(e) => onChange({ kind: "url", url: e.target.value })}
            placeholder="https://docs.google.com/.../pub?output=csv"
            style={{ borderColor: "var(--ab-border)" }}
            type="url"
            value={source.url}
          />
          {defaultUrl && (
            <div className="text-[color:var(--ab-muted)] text-xs">
              За замовчуванням (CSV_IMPORT_URL): {defaultUrl}
            </div>
          )}
        </div>
      ) : (
        <input
          accept=".csv,.tsv,.txt"
          onChange={(e) =>
            onChange({ file: e.target.files?.[0] ?? null, kind: "file" })
          }
          type="file"
        />
      )}
    </fieldset>
  );
}
