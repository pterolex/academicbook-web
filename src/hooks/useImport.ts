"use client";
import { useCallback, useEffect, useState } from "react";
import type { ImportHistoryRow, ImportReport } from "@/lib/ApiClient";
import { useAuth } from "@/store/auth";
import { useApi } from "./useApi";

export type ImportMode = "url" | "file";

export function useImport() {
  const api = useApi();
  const signedIn = useAuth((s) => s.user !== null);

  const [mode, setMode] = useState<ImportMode>("url");
  const [file, setFile] = useState<File | null>(null);
  const [defaultUrl, setDefaultUrl] = useState("");
  const [url, setUrl] = useState("");
  const [report, setReportState] = useState<ImportReport | null>(null);
  const [deleteConfirmed, setDeleteConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ImportHistoryRow[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  // A confirmation covers only the report it was given for.
  const setReport = useCallback((r: ImportReport | null) => {
    setReportState(r);
    setDeleteConfirmed(false);
  }, []);

  const loadHistory = useCallback(async () => {
    setHistoryLoading(true);
    try {
      setHistory(await api.admin.importHistory(20));
    } catch {
      // ignore
    } finally {
      setHistoryLoading(false);
    }
  }, [api]);

  useEffect(() => {
    if (!signedIn) {
      return;
    }
    api.admin
      .importSource()
      .then((d) => {
        setDefaultUrl(d.url);
        setUrl(d.url);
      })
      .catch(() => {
        // Without the default the field starts empty and a URL can still be typed.
      });
    loadHistory();
  }, [api, signedIn, loadHistory]);

  const run = useCallback(
    async (dryRun: boolean) => {
      if (mode === "file" && !file) {
        return;
      }
      setBusy(true);
      setError(null);
      const confirmDelete =
        !dryRun && deleteConfirmed ? report?.toDelete : undefined;
      try {
        const r =
          mode === "file"
            ? await api.admin.importFile(file as File, dryRun, confirmDelete)
            : await api.admin.importUrl(
                url && url !== defaultUrl ? url : undefined,
                dryRun,
                confirmDelete
              );
        setReport(r);
        if (r.committed) {
          loadHistory();
        }
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setBusy(false);
      }
    },
    [
      api,
      mode,
      file,
      url,
      defaultUrl,
      loadHistory,
      report,
      deleteConfirmed,
      setReport,
    ]
  );

  const changeMode = (m: ImportMode) => {
    setMode(m);
    setReport(null);
  };

  return {
    mode,
    changeMode,
    file,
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
    history,
    historyLoading,
    loadHistory,
    run,
  };
}
