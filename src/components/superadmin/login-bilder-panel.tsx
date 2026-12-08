import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Trash2, Upload } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { createLoginBildUpload, deleteLoginBild, listLoginBilderAdmin, saveLoginBildEinstellung } from "@/lib/login-bilder.functions";

const BUCKET = "login-bilder";
const MAX = 1024 * 1024 * 1024;
const BASIS = (import.meta.env.VITE_SUPABASE_URL as string).replace(/\/$/, "");
const voll = (u: string) => (u.startsWith("http") ? u : BASIS + u);

type Bild = { name: string; url: string; x: number; y: number; ganz: boolean };

export function LoginBilderPanel() {
  const [items, setItems] = useState<Bild[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const load = async () => {
    try {
      setItems(await listLoginBilderAdmin());
    } catch (e) {
      setStatus({ ok: false, text: `Bilder konnten nicht geladen werden: ${(e as Error).message}` });
    }
  };
  useEffect(() => { load(); }, []);

  const upload = async (files: File[]) => {
    if (!files.length) return;
    setBusy(true);
    setStatus(null);
    let ok = 0;
    const fehler: string[] = [];
    try {
      for (const f of files) {
        const ext = (f.name.split(".").pop() ?? "").toLowerCase();
        if (!/^(jpe?g|png|webp|gif|avif)$/.test(ext)) { fehler.push(`${f.name}: nur JPG, PNG, WebP, GIF oder AVIF`); continue; }
        if (f.size > MAX) { fehler.push(`${f.name}: größer als 1 GB`); continue; }
        try {
          const ziel = await createLoginBildUpload({ data: { ext } });
          const { error } = await supabase.storage.from(BUCKET).uploadToSignedUrl(ziel.path, ziel.token, f, { contentType: f.type || `image/${ext}` });
          if (error) throw error;
          ok++;
        } catch (e) {
          const m = (e as Error).message ?? String(e);
          const hint = /exceeded|too large|413|maximum/i.test(m) ? " – Datei zu groß für den Speicher-Server" : "";
          fehler.push(`${f.name}: ${m}${hint}`);
        }
      }
      await load();
      if (fehler.length) { setStatus({ ok: false, text: fehler.join(" · ") }); toast.error("Hochladen fehlgeschlagen"); }
      else if (ok) { setStatus({ ok: true, text: `${ok} Bild(er) hochgeladen` }); toast.success(`${ok} Bild(er) hochgeladen`); }
    } finally { setBusy(false); }
  };

  const remove = async (name: string) => {
    try {
      await deleteLoginBild({ data: { name } });
      toast.success("Bild gelöscht");
      load();
    } catch (e) { toast.error((e as Error).message); }
  };

  const einstellen = async (name: string, neu: Partial<Bild>) => {
    const alt = items.find((i) => i.name === name);
    if (!alt) return;
    const ziel = { ...alt, ...neu };
    setItems((l) => l.map((i) => (i.name === name ? ziel : i)));
    try {
      await saveLoginBildEinstellung({ data: { name, x: ziel.x, y: ziel.y, ganz: ziel.ganz } });
      toast.success("Bildausschnitt gespeichert");
    } catch (e) {
      setItems((l) => l.map((i) => (i.name === name ? alt : i)));
      toast.error(`Speichern fehlgeschlagen: ${(e as Error).message}`);
    }
  };

  return (
    <Card>
      <CardHeader><CardTitle>Bilder der Anmeldeseite</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Sind hier Bilder hinterlegt, zeigt die Anmeldeseite zufällig eines davon statt der Standardbilder. Max. 1 GB pro Bild.
          Klicke im Bild auf die Stelle, die immer zu sehen sein soll – rechts daneben siehst du, wie es auf der Anmeldeseite erscheint.
        </p>
        <label className="inline-flex">
          <input type="file" accept="image/*" multiple className="hidden" disabled={busy} onChange={(e) => { const files = Array.from(e.target.files ?? []); e.target.value = ""; upload(files); }} />
          <span className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
            <Upload className="h-4 w-4" /> {busy ? "Lädt hoch…" : "Bilder hochladen"}
          </span>
        </label>
        {status && (
          <p role="status" className={`rounded-md border px-3 py-2 text-sm ${status.ok ? "border-border text-foreground" : "border-destructive text-destructive"}`}>
            {status.text}
          </p>
        )}
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">Keine eigenen Bilder – Standardbilder aktiv.</p>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {items.map((it, nr) => (
              <div key={it.name} className="space-y-3 rounded-lg border p-3">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <button
                    type="button"
                    className="relative block w-full cursor-crosshair overflow-hidden rounded-md border bg-muted"
                    aria-label={`Sichtbare Stelle für Bild ${nr + 1} wählen`}
                    onClick={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      einstellen(it.name, {
                        x: Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))),
                        y: Math.round(Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100))),
                      });
                    }}
                  >
                    <img src={voll(it.url)} alt="" className="block h-auto w-full" />
                    {!it.ganz && (
                      <span
                        className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary ring-3 ring-primary/30"
                        style={{ left: `${it.x}%`, top: `${it.y}%` }}
                      />
                    )}
                  </button>
                  <div className="w-28 shrink-0 space-y-1">
                    <div className="aspect-square overflow-hidden rounded-md border bg-muted">
                      <img
                        src={voll(it.url)}
                        alt=""
                        data-testid={`vorschau-${nr}`}
                        className={`h-full w-full ${it.ganz ? "object-contain" : "object-cover"}`}
                        style={{ objectPosition: `${it.x}% ${it.y}%` }}
                      />
                    </div>
                    <p className="text-center text-xs text-muted-foreground">Vorschau</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-sm">
                    <Switch checked={it.ganz} onCheckedChange={(v) => einstellen(it.name, { ganz: v })} />
                    Ganzes Bild zeigen (mit Rand)
                  </label>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" disabled={it.ganz} onClick={() => einstellen(it.name, { x: 50, y: 50 })}>
                      Mitte
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => remove(it.name)}>
                      <Trash2 className="h-4 w-4" /> Löschen
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
