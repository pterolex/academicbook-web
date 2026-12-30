"use client";
import { useEffect, useState } from "react";
import type { ImportReport } from "@/lib/ApiClient";
import { errorMessage } from "@/lib/error-message";
import { useApi } from "./useApi";

export type ImportSource =
  | { kind: "url"; url: string }
  | { file: File | null; kind: "file" };

const isChosen = (source: ImportSource): boolean =>
  source.kind === "file" ? source.file !== null : source.url !== "";

// Catalogue import: a trial run gives a report, and only that report can be
// committed. Changing the source drops it.
export function useImport({ onCommitted }: { onCommitted: () => void }) {
  const api = useApi();
  const [defaultUrl, setDefaultUrl] = useState("");
  const [source, setSourceState] = useState<ImportSource>({
    kind: "url",
    url: "",
  });
  const [report, setReportState] = useState<ImportReport | null>(null);
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canRun = !busy && isChosen(source);
  const canCommit =
    canRun &&
    report !== null &&
    !report.committed &&
    (!report.needsDeleteConfirmation || deleteConfirmed);

  useEffect(() => {
    api.admin
      .importSource()
      .then((d) => {
        setDefaultUrl(d.url);
        // Keeps a source chosen while the default was loading.
        setSourceState((prev) =>
          prev.kind === "url" && !prev.url ? { ...prev, url: d.url } : prev
        );
      })
      .catch(() => {
        // Without the default the field starts empty and a URL can still be typed.
      });
  }, [api]);

  // A confirmation covers only the report it was given for.
  const setReport = (r: ImportReport | null) => {
    setReportState(r);
    setDeleteConfirmed(false);
  };

  const send = (dryRun: boolean): Promise<ImportReport> => {
    const confirmDelete =
      !dryRun && deleteConfirmed ? report?.toDelete : undefined;
    if (source.kind === "url") {
      const url = source.url === defaultUrl ? undefined : source.url;
      return api.admin.importUrl(url, dryRun, confirmDelete);
    }
    if (!source.file) {
      throw new Error("No import file chosen");
    }
    return api.admin.importFile(source.file, dryRun, confirmDelete);
  };

  const run = async (dryRun: boolean) => {
    if (!(dryRun ? canRun : canCommit)) {
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const result = await send(dryRun);
      setReport(result);
      if (result.committed) {
        onCommitted();
      }
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return {
    source,
    setSource: (next: ImportSource) => {
      setSourceState(next);
      setReport(null);
    },
    defaultUrl,
    report,
    deleteConfirmed,
    setDeleteConfirmed,
    busy,
    error,
    canRun,
    canCommit,
    run,
  };
}
