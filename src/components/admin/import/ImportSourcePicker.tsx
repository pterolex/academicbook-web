import type { ImportMode } from "@/hooks/useImport";

export function ImportSourcePicker({
  mode,
  onMode,
  url,
  onUrl,
  defaultUrl,
  disabled,
  onFile,
}: {
  mode: ImportMode;
  onMode: (m: ImportMode) => void;
  url: string;
  onUrl: (u: string) => void;
  defaultUrl: string;
  // While a run is going: its report must match the source on screen.
  disabled: boolean;
  onFile: (f: File | null) => void;
}) {
  return (
    <fieldset className="space-y-4" disabled={disabled}>
      <div className="flex gap-3 text-sm">
        <label className="flex items-center gap-1" htmlFor="import-url">
          <input
            checked={mode === "url"}
            id="import-url"
            onChange={() => onMode("url")}
            type="radio"
          />
          URL (Google Sheets / link)
        </label>
        <label className="flex items-center gap-1" htmlFor="import-file">
          <input
            checked={mode === "file"}
            id="import-file"
            onChange={() => onMode("file")}
            type="radio"
          />
          Файл
        </label>
      </div>

      {mode === "url" ? (
        <div className="space-y-2">
          <input
            className="w-full border px-2 py-1 text-sm"
            onChange={(e) => onUrl(e.target.value)}
            placeholder="https://docs.google.com/.../pub?output=csv"
            style={{ borderColor: "var(--ab-border)" }}
            type="url"
            value={url}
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
          onChange={(e) => onFile(e.target.files?.[0] ?? null)}
          type="file"
        />
      )}
    </fieldset>
  );
}
