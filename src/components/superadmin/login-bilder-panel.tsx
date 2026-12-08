import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Trash2, Upload } from "lucide-react";
import { createLoginBildUpload, deleteLoginBild, listLoginBilderAdmin } from "@/lib/login-bilder.functions";

const BUCKET = "login-bilder";
const MAX = 1024 * 1024 * 1024;
const BASIS = (import.meta.env.VITE_SUPABASE_URL as string).replace(/\/$/, "");
const voll = (u: string) => (u.startsWith("http") ? u : BASIS + u);

export function LoginBilderPanel() {
  const [items, setItems] = useState<{ name: string; url: string }[]>([]);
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

  return (
    <Card>
      <CardHeader><CardTitle>Bilder der Anmeldeseite</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Sind hier Bilder hinterlegt, zeigt die Anmeldeseite zufällig eines davon statt der Standardbilder. Max. 1 GB pro Bild.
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
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {items.map((it) => (
              <div key={it.name} className="group relative overflow-hidden rounded-lg border">
                <img src={voll(it.url)} alt="" className="aspect-video w-full object-cover" />
                <Button size="icon" variant="destructive" className="absolute right-2 top-2 h-8 w-8" onClick={() => remove(it.name)} aria-label="Bild löschen">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
