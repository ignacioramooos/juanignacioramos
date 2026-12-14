import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Lock, ArrowLeft, Loader2, Presentation, FolderOpen } from "@/components/icons";
import { DocumentTree, type DriveFile, type FolderNode } from "@/components/private/DocumentTree";
import { DocumentPreview } from "@/components/private/DocumentPreview";

import { Navbar } from "@/components/Navbar";
import { SEOHead } from "@/components/SEOHead";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/i18n/LanguageContext";

const PrivateDecks = lazy(() => import("@/components/private/PrivateDecks"));

const SESSION_KEY = "resume-private-unlocked";
const SESSION_PASS = "resume-private-pass";

type Tab = "decks" | "documents";

const ResumePrivatePage = () => {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const [params, setParams] = useSearchParams();
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("documents");

  const [tree, setTree] = useState<FolderNode | null>(null);
  const [docsError, setDocsError] = useState(false);
  const docsLoading = unlocked && !tree && !docsError;
  const [preview, setPreview] = useState<DriveFile | null>(null);

  useEffect(() => {
    // Retire legacy browser storage. Keep credentials only in this mounted view.
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_PASS);
    if (params.has("k")) {
      setPassword(params.get("k") || "");
      const clean = new URLSearchParams(params);
      clean.delete("k");
      setParams(clean, { replace: true });
    }
  }, [params, setParams]);

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);

  const lock = useCallback(() => {
    setUnlocked(false);
    setPassword("");
    setPreview(null);
    setTree(null);
    setDocsError(false);
    setTab("documents");
  }, []);

  useEffect(() => {
    window.addEventListener("pagehide", lock);
    return () => window.removeEventListener("pagehide", lock);
  }, [lock]);

  useEffect(() => {
    if (!docsLoading) return;
    const controller = new AbortController();
    const { signal } = controller;
    async function loadDocuments() {
      try {
        const { data, error } = await supabase.functions.invoke("private-documents", {
          body: { password },
          signal,
        });
        if (signal.aborted) return;
        if (error || !data?.ok || !data.tree) throw new Error("Missing document tree");
        setTree(data.tree as FolderNode);
      } catch {
        if (!signal.aborted) setDocsError(true);
      }
    }
    void loadDocuments();
    return () => controller.abort();
  }, [docsLoading, password]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke("resume-access", {
        body: { password },
      });
      if (fnError || !data?.ok) {
        setError(isEs ? "Contraseña incorrecta." : "Incorrect password.");
        return;
      }
      setUnlocked(true);
    } catch {
      setError(isEs ? "Algo salió mal. Intentá de nuevo." : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const tabs: { id: Tab; label: string; icon: typeof Presentation }[] = [
    { id: "documents", label: isEs ? "Documentos" : "Documents", icon: FolderOpen },
    { id: "decks", label: isEs ? "Presentaciones" : "Presentations", icon: Presentation },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead title="Private Access — Juan Ignacio Ramos" description="Password-protected area." />
      <Navbar />
      <main
        className={`${tab === "documents" ? "max-w-6xl" : "max-w-3xl"} mx-auto px-6 pt-28 pb-28 transition-[color,background-color,border-color,opacity,transform]`}
      >
        <Link
          to="/resume"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={15} />
          {isEs ? "Volver al currículum" : "Back to resume"}
        </Link>

        {!unlocked ? (
          <div className="mx-auto mt-16 max-w-md rounded-2xl border border-border bg-card p-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <Lock size={18} />
              </span>
              <div>
                <h1 className="font-display text-lg font-bold">
                  {isEs ? "Espacio protegido" : "Protected space"}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {isEs ? "Ingresá la contraseña para continuar." : "Enter the password to continue."}
                </p>
              </div>
            </div>

            <form onSubmit={submit} className="space-y-3">
              <input
                type="password"
                autoComplete="current-password"
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                aria-label={isEs ? "Contraseña" : "Password"}
                placeholder={isEs ? "Contraseña" : "Password"}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
              {error && (
                <p className="text-sm text-destructive" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {loading && <Loader2 size={15} className="animate-spin" />}
                {isEs ? "Entrar" : "Enter"}
              </button>
            </form>
          </div>
        ) : (
          <div className="mt-12">
            <h1 className="font-display text-3xl font-bold tracking-tight">
              {isEs ? "Material adicional" : "Further Information"}
            </h1>

            <button className="my-4 underline underline-offset-4" onClick={lock}>
              {isEs ? "Bloquear" : "Lock"}
            </button>
            <div className="mt-6 flex flex-wrap gap-2">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    setTab(id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors ${
                    tab === id
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </div>

            {tab === "documents" ? (
              <>
                <p className="mt-6 text-muted-foreground">
                  {isEs
                    ? "Documentos privados, agrupados por carpeta. Tocá uno para verlo acá mismo."
                    : "Private documents, grouped by folder. Tap one to read it right here."}
                </p>

                {docsLoading && (
                  <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 size={15} className="animate-spin" />
                    {isEs ? "Cargando documentos…" : "Loading documents…"}
                  </p>
                )}

                {docsError && (
                  <div className="mt-8 space-y-3">
                    <p className="text-sm text-destructive" role="alert">
                      {isEs ? "No se pudieron cargar los documentos." : "Documents could not be loaded."}
                    </p>
                    <button
                      onClick={() => setDocsError(false)}
                      className="rounded-full border border-border px-4 py-1.5 text-sm transition-colors hover:bg-muted"
                    >
                      {isEs ? "Reintentar" : "Retry"}
                    </button>
                  </div>
                )}

                {tree && !docsLoading && (
                  <div className="mt-8">
                    <DocumentTree node={tree} onSelect={setPreview} isEs={isEs} />
                  </div>
                )}
              </>
            ) : (
              <>
                <p className="mt-6 text-muted-foreground">
                  {isEs
                    ? "Presentaciones. Elegí una y usá «Present» para pantalla completa (flechas para navegar)."
                    : "Presentations. Pick one and hit Present for fullscreen (arrow keys to navigate)."}
                </p>

                <Suspense fallback={<Loader2 className="animate-spin" />}>
                  <PrivateDecks isEs={isEs} />
                </Suspense>
              </>
            )}
          </div>
        )}
      </main>

      {preview && <DocumentPreview file={preview} onClose={() => setPreview(null)} isEs={isEs} />}
    </div>
  );
};

export default ResumePrivatePage;
