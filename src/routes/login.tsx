import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import logo from "@/assets/alarmdesk-logo.png";
import { Mail, Lock, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import hero1 from "@/assets/login-hero-1.jpg";
import hero2 from "@/assets/login-hero-2.jpg";
import hero3 from "@/assets/login-hero-3.jpg";
import hero4 from "@/assets/login-hero-4.jpg";
import { toAuthPassword } from "@/lib/password-compat";
import { getLoginBilder } from "@/lib/login-bilder.functions";

const HERO_IMAGES = [hero1, hero2, hero3, hero4];

function getRandomHero() {
  return HERO_IMAGES[Math.floor(Math.random() * HERO_IMAGES.length)];
}

type VersionInfo = {
  current_version: string;
  versions: { id: string; version: string; changelog: string | null; released_at: string }[];
};

export const Route = createFileRoute("/login")({
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: "/dashboard" });
  },
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.classList.contains("light") ? "light" : html.classList.contains("dark") ? "dark" : null;
    const prevTheme = html.getAttribute("data-theme");
    html.classList.remove("light", "dark");
    html.classList.add("light");
    if (!html.getAttribute("data-theme")) html.setAttribute("data-theme", "midnight");
    return () => {
      html.classList.remove("light", "dark");
      if (prev) html.classList.add(prev);
      if (prevTheme === null) html.removeAttribute("data-theme");
      else html.setAttribute("data-theme", prevTheme);
    };
  }, []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState<VersionInfo | null>(null);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  useEffect(() => {
    getLoginBilder()
      .then((list) => {
        if (!list.length) return setHeroImage(getRandomHero()!);
        const u = list[Math.floor(Math.random() * list.length)]!;
        setHeroImage(u.startsWith("http") ? u : (import.meta.env.VITE_SUPABASE_URL as string).replace(/\/$/, "") + u);
      })
      .catch(() => setHeroImage(getRandomHero()!));
  }, []);
  const [mode, setMode] = useState<"login" | "forgot">("login");
  const [resetSent, setResetSent] = useState(false);
  const [dbStatus, setDbStatus] = useState<"connecting" | "online" | "offline">("connecting");

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      if (!cancelled) setDbStatus((s) => (s === "online" ? s : "connecting"));
      try {
        const r = await fetch("/api/public/version", { cache: "no-store" });
        if (!r.ok) throw new Error(String(r.status));
        const data = await r.json();
        if (cancelled) return;
        setInfo(data);
        setDbStatus("online");
      } catch {
        if (!cancelled) setDbStatus("offline");
      }
    };
    check();
    const id = setInterval(check, 15000);
    return () => { cancelled = true; clearInterval(id); };
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: toAuthPassword(password),
      });
      if (error) throw error;
      toast.success("Willkommen!");
      navigate({ to: "/dashboard" });
    } catch (err: any) {
      toast.error(err.message ?? "Fehler beim Anmelden");
    } finally {
      setLoading(false);
    }
  };

  const submitForgot = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      setResetSent(true);
      toast.success("E-Mail wurde versendet");
    } catch (err: any) {
      toast.error(err.message ?? "Fehler beim Senden");
    } finally {
      setLoading(false);
    }
  };

  const feld =
    "h-12 w-full rounded-lg border border-border bg-background pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/15";
  const label = "block text-sm font-medium text-foreground";
  const knopf =
    "group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground antialiased lg:flex-row">
      {/* Bild */}
      <div className="relative h-44 shrink-0 overflow-hidden bg-muted sm:h-56 lg:h-auto lg:min-h-screen lg:w-[56%]">
        {heroImage && (
          <img
            src={heroImage}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-scrim/85 via-scrim/20 to-scrim/40" />

        <div className="relative z-10 flex h-full flex-col justify-between p-6 lg:p-12">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-on-image">
              <img src={logo} alt="" className="size-6 object-contain" />
            </div>
            <div className="text-on-image">
              <div className="text-lg font-bold leading-none tracking-tight">AlarmDesk</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-on-image/75">Einsatzverwaltung</div>
            </div>
          </div>

          <div className="hidden max-w-lg text-on-image lg:block">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight xl:text-5xl">
              Schnell. Übersichtlich.<br />Im Einsatz bereit.
            </h1>
            <p className="mt-4 text-base text-on-image/80">
              Einsätze, Fahrer, Schlüssel und Notdienste an einem zentralen Ort.
            </p>
          </div>
        </div>
      </div>

      {/* Anmeldung */}
      <div className="flex flex-1 flex-col px-6 py-8 lg:px-16 lg:py-10">
        <div className="flex justify-end">
          <StatusBadge status={dbStatus} />
        </div>

        <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-10">
          <h2 className="text-3xl font-bold tracking-tight">
            {mode === "login" ? "Anmelden" : resetSent ? "E-Mail versendet" : "Passwort vergessen"}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {mode === "login"
              ? "Willkommen zurück bei AlarmDesk."
              : resetSent
                ? "Prüfe dein Postfach für den Reset-Link."
                : "Wir senden dir einen Link zum Zurücksetzen."}
          </p>

          <div className="mt-8">
            {mode === "forgot" && resetSent ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3 rounded-lg border border-success/20 bg-success/10 p-4">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
                  <div className="min-w-0 text-sm">
                    <p className="font-semibold text-foreground">Link gesendet an</p>
                    <p className="break-all text-muted-foreground">{email}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Der Link ist 60 Minuten gültig. Schaue auch im Spam-Ordner nach.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => { setMode("login"); setResetSent(false); }}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-border text-sm font-semibold text-foreground transition-colors hover:bg-muted/50"
                >
                  <ArrowLeft className="size-4" /> Zurück zur Anmeldung
                </button>
              </div>
            ) : mode === "forgot" ? (
              <form onSubmit={submitForgot} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="reset-email" className={label}>E-Mail</label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute inset-y-0 left-3.5 my-auto size-[18px] text-muted-foreground" />
                    <input
                      id="reset-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nutzer@organisation.de"
                      className={feld}
                    />
                  </div>
                </div>
                <button type="submit" disabled={loading} className={knopf}>
                  {loading ? "Wird gesendet…" : "Reset-Link senden"}
                  {!loading && <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="flex w-full items-center justify-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="size-4" /> Zurück zur Anmeldung
                </button>
              </form>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="login-email" className={label}>E-Mail</label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute inset-y-0 left-3.5 my-auto size-[18px] text-muted-foreground" />
                    <input
                      id="login-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nutzer@organisation.de"
                      className={feld}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="login-passwort" className={label}>Passwort</label>
                    <button
                      type="button"
                      onClick={() => { setMode("forgot"); setResetSent(false); }}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Vergessen?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute inset-y-0 left-3.5 my-auto size-[18px] text-muted-foreground" />
                    <input
                      id="login-passwort"
                      type="password"
                      required
                      minLength={4}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className={feld}
                    />
                  </div>
                </div>

                <button type="submit" disabled={loading} className={knopf}>
                  {loading ? "Bitte warten…" : "Anmelden"}
                  {!loading && <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" />}
                </button>
              </form>
            )}
          </div>

          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
            Zugänge werden ausschließlich durch den zuständigen Administrator verwaltet.
          </p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <VersionBadge info={info} />
        </div>
      </div>
    </div>
  );
}

function VersionBadge({ info }: { info: VersionInfo | null }) {
  const version = info?.current_version ?? "…";
  return (
    <div className="inline-flex flex-col lg:flex-row items-center gap-0.5 lg:gap-2 px-3 py-1.5 rounded-lg border border-border/60">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground tracking-tight">
        <span>© 2026 AlarmDesk</span>
        <span className="text-border">·</span>
        <Dialog>
          <DialogTrigger asChild>
            <button className="text-primary hover:underline">v{version}</button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Changelog</DialogTitle>
              <DialogDescription>Aktuelle Version: v{version}</DialogDescription>
            </DialogHeader>
            <div className="space-y-5 mt-2">
              {(info?.versions ?? []).length === 0 && (
                <p className="text-sm text-muted-foreground">Noch keine Einträge.</p>
              )}
              {info?.versions.map((v) => (
                <div key={v.id} className="border-l-2 border-primary/40 pl-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-semibold text-sm">v{v.version}</div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(v.released_at).toLocaleDateString("de-DE")}
                    </div>
                  </div>
                  {v.changelog && (
                    <pre className="mt-1 whitespace-pre-wrap text-xs text-muted-foreground font-sans">
                      {v.changelog}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="text-[9px] text-muted-foreground leading-none lg:pl-2 lg:border-l lg:border-border/50">
        Ein Produkt vom <span className="font-medium text-foreground/80">Kiehn Network</span>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: "connecting" | "online" | "offline" }) {
  const cfg = {
    online: { label: "System Online", cls: "bg-success/15 text-success border-success/20", dot: "bg-success", ping: true },
    connecting: { label: "Verbindungsaufbau…", cls: "bg-warning/15 text-warning border-warning/20", dot: "bg-warning", ping: true },
    offline: { label: "Keine Verbindung möglich", cls: "bg-destructive/15 text-destructive border-destructive/20", dot: "bg-destructive", ping: false },
  }[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border uppercase tracking-wider ${cfg.cls}`}>
      <span className="relative flex h-1.5 w-1.5">
        {cfg.ping && <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${cfg.dot}`} />}
        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${cfg.dot}`} />
      </span>
      {cfg.label}
    </span>
  );
}
