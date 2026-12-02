import { resolveMealDbKey, verifyMealDbKey } from "@/infrastructure/api/themealdb.api";
import { useMealStore } from "@/presentation/stores/meal.store";
import { CheckCircle, Key, WarningCircle, X } from "@phosphor-icons/react";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";

interface ApiKeyModalProps {
  open: boolean;
  onClose: () => void;
}

export function ApiKeyModal({ open, onClose }: ApiKeyModalProps) {
  const customApiKey = useMealStore((s) => s.customApiKey);
  const setCustomApiKey = useMealStore((s) => s.setCustomApiKey);

  const [draftKey, setDraftKey] = useState(customApiKey);
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; message: string } | null>(null);

  useEffect(() => {
    if (open) {
      setDraftKey(useMealStore.getState().customApiKey);
      setFeedback(null);
    }
  }, [open]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftKey.trim();
    if (!cleaned) {
      setCustomApiKey("");
      setFeedback({
        kind: "ok",
        message: "Menggunakan TheMealDB Public Test Key ('1') secara default.",
      });
      return;
    }

    setChecking(true);
    setFeedback(null);
    try {
      const ok = await verifyMealDbKey(cleaned);
      if (ok) {
        setCustomApiKey(cleaned);
        setFeedback({ kind: "ok", message: "API key terverifikasi dan tersimpan di browser." });
      } else {
        setFeedback({
          kind: "err",
          message: "API key merespons kosong. Pastikan Patreon/V1 key TheMealDB valid.",
        });
      }
    } catch {
      setFeedback({
        kind: "err",
        message: "Gagal menghubungi TheMealDB API dengan key tersebut.",
      });
    } finally {
      setChecking(false);
    }
  };

  const handleReset = () => {
    setDraftKey("");
    setCustomApiKey("");
    setFeedback({ kind: "ok", message: "Direset ke Public Key ('1')." });
  };

  const activeKey = resolveMealDbKey();

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
        >
          <m.dialog
            open
            aria-labelledby="mealdb-key-title"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="static w-full max-w-md rounded-2xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-6 text-[var(--meal-ink)] shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--meal-forest-soft)] text-[var(--meal-forest)]">
                  <Key size={18} weight="duotone" />
                </div>
                <div>
                  <h2 id="mealdb-key-title" className="text-sm font-bold">
                    Konfigurasi TheMealDB API Key
                  </h2>
                  <p className="text-xs text-[var(--meal-muted)]">
                    Key aktif saat ini:{" "}
                    <span className="font-mono-num font-semibold text-[var(--meal-ink)]">
                      {activeKey === "1" ? "Public ('1')" : "Custom Key"}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pengaturan API key"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)]"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="mealdb-api-key-input"
                  className="block text-xs font-semibold text-[var(--meal-ink)]"
                >
                  TheMealDB API Key (Opsional)
                </label>
                <input
                  id="mealdb-api-key-input"
                  type="password"
                  value={draftKey}
                  onChange={(e) => setDraftKey(e.target.value)}
                  placeholder="Kosongkan untuk pakai public key '1'"
                  className="h-10 w-full rounded-xl border border-[var(--meal-border)] bg-[var(--meal-bg)] px-3 text-xs text-[var(--meal-ink)] placeholder:text-[var(--meal-muted)]/70 focus:border-[var(--meal-forest)] focus:outline-none"
                />
                <p className="text-[11px] leading-relaxed text-[var(--meal-muted)]">
                  Disimpan aman di <code className="font-mono-num">localStorage</code> browser Anda
                  saja. Dukung Patreon developer key untuk fitur multi-filter lanjutan.
                </p>
              </div>

              {feedback && (
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
                    feedback.kind === "ok"
                      ? "border-[var(--meal-forest)]/30 bg-[var(--meal-forest-soft)] text-[var(--meal-forest)]"
                      : "border-[var(--meal-accent)]/30 bg-[var(--meal-accent)]/10 text-[var(--meal-accent)]"
                  }`}
                >
                  {feedback.kind === "ok" ? (
                    <CheckCircle size={16} className="shrink-0" />
                  ) : (
                    <WarningCircle size={16} className="shrink-0" />
                  )}
                  <span>{feedback.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="h-9 rounded-xl border border-[var(--meal-border)] px-3.5 text-xs font-semibold text-[var(--meal-muted)] transition-transform active:scale-[0.98] hover:bg-[var(--meal-subtle)]"
                >
                  Reset ke Default (&apos;1&apos;)
                </button>
                <button
                  type="submit"
                  disabled={checking}
                  className="h-9 rounded-xl bg-[var(--meal-accent)] px-4 text-xs font-semibold text-[var(--meal-accent-fg)] transition-transform active:scale-[0.98] hover:bg-[var(--meal-accent-hover)] disabled:opacity-60"
                >
                  {checking ? "Memverifikasi..." : "Verifikasi & Simpan"}
                </button>
              </div>
            </form>
          </m.dialog>
        </m.div>
      )}
    </AnimatePresence>
  );
}
