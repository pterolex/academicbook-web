"use client";
import { useEffect, useState } from "react";
import type { ImportReport } from "@/lib/ApiClient";
import { errorMessage } from "@/lib/error-message";
import { useApi } from "./useApi";

export type ImportMode = "url" | "file";

// Catalogue import: a trial run gives a report, and only that report can be
// committed. Changing the source drops it.
export function useImport({ onCommitted }: { onCommitted: () => void }) {
  const api = useApi();
  const [mode, setMode] = useState<ImportMode>("url");
  const [file, setFile] = useState<File | null>(null);
  const [defaultUrl, setDefaultUrl] = useState("");
  const [url, setUrl] = useState("");
  const [report, setReportState] = useState<ImportReport | null>(null);
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canRun = !busy && (mode === "file" ? file !== null : url !== "");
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
        // Keeps a URL typed while the default was loading.
        setUrl((typed) => typed || d.url);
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
    return mode === "file" && file
      ? api.admin.importFile(file, dryRun, confirmDelete)
      : api.admin.importUrl(
          url === defaultUrl ? undefined : url,
          dryRun,
          confirmDelete
        );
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
    mode,
    setMode: (m: ImportMode) => {
      setMode(m);
      setReport(null);
    },
    setFile: (f: File | null) => {
      setFile(f);
      setReport(null);
    },
    url,
    setUrl: (u: string) => {
      setUrl(u);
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
