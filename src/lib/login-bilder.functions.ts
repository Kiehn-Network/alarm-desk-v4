import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const BUCKET = "login-bilder";
const BILD = /\.(jpe?g|png|webp|gif|avif)$/i;

// Nur der Pfad ab /storage/v1 – der Browser setzt seine eigene Server-Adresse davor.
// So funktionieren die Links auch, wenn der Server intern eine andere Adresse nutzt.
function relativ(url: string | null | undefined): string | null {
  if (!url) return null;
  const i = url.indexOf("/storage/v1/");
  return i >= 0 ? url.slice(i) : url;
}

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

// Legt den Speicher an, falls er (z. B. lokal) noch fehlt.
async function ensureBucket() {
  const sb = await admin();
  const { data } = await sb.storage.getBucket(BUCKET);
  if (data) return;
  const mit = await sb.storage.createBucket(BUCKET, { public: false, fileSizeLimit: 1024 * 1024 * 1024 });
  if (!mit.error || /already exists/i.test(mit.error.message)) return;
  const ohne = await sb.storage.createBucket(BUCKET, { public: false });
  if (ohne.error && !/already exists/i.test(ohne.error.message)) {
    throw new Error(`Speicher „${BUCKET}“ konnte nicht angelegt werden: ${ohne.error.message}`);
  }
}

async function liste() {
  const sb = await admin();
  const { data, error } = await sb.storage.from(BUCKET).list("", { limit: 50 });
  if (error) throw new Error(error.message);
  const files = (data ?? []).filter((f) => f.id && BILD.test(f.name));
  if (!files.length) return [] as { name: string; url: string }[];
  const { data: signed, error: e2 } = await sb.storage
    .from(BUCKET)
    .createSignedUrls(files.map((f) => f.name), 60 * 60 * 6);
  if (e2) throw new Error(e2.message);
  return (signed ?? [])
    .map((s, i) => ({ name: files[i]!.name, url: relativ(s.signedUrl) ?? "" }))
    .filter((x) => x.url);
}

// Öffentlich: liefert kurzlebige Links zu den vom Superadmin hochgeladenen Login-Bildern.
export const getLoginBilder = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return (await liste()).map((x) => x.url);
  } catch {
    return [] as string[];
  }
});

async function nurSuperadmin(supabase: { rpc: (fn: "is_superadmin") => PromiseLike<{ data: unknown }> }) {
  const { data } = await supabase.rpc("is_superadmin");
  if (!data) throw new Error("Nur der Superadmin darf die Anmeldebilder verwalten.");
}

export const listLoginBilderAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await nurSuperadmin(context.supabase as never);
    await ensureBucket();
    return liste();
  });

export const createLoginBildUpload = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ ext: z.string().regex(/^(jpe?g|png|webp|gif|avif)$/i) }).parse(d))
  .handler(async ({ data, context }) => {
    await nurSuperadmin(context.supabase as never);
    await ensureBucket();
    const sb = await admin();
    const path = `${crypto.randomUUID()}.${data.ext.toLowerCase()}`;
    const { data: up, error } = await sb.storage.from(BUCKET).createSignedUploadUrl(path);
    if (error || !up) throw new Error(error?.message ?? "Upload-Link konnte nicht erstellt werden");
    return { path: up.path, token: up.token };
  });

export const deleteLoginBild = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ name: z.string().regex(/^[\w-]+\.[a-z0-9]+$/i) }).parse(d))
  .handler(async ({ data, context }) => {
    await nurSuperadmin(context.supabase as never);
    const sb = await admin();
    const { error } = await sb.storage.from(BUCKET).remove([data.name]);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
