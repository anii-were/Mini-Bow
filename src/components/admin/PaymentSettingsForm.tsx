"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import {
  GATEWAY_ORDER,
  GATEWAYS,
  gatewayDef,
  type GatewayId,
  type PaymentSettings,
} from "@/lib/payments";
import { useStore } from "@/lib/store";

const inputCls =
  "h-12 w-full rounded-full border-2 border-blush bg-white px-5 text-sm font-semibold text-ink placeholder:text-ink-soft focus:border-pink focus:outline-none";
const labelCls = "mb-1.5 block font-display text-sm font-semibold text-pink-deep";

export default function PaymentSettingsForm() {
  const { pushToast } = useStore();
  const [settings, setSettings] = useState<PaymentSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/payments/settings")
      .then(async (res) => {
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) throw new Error(data.error ?? "Failed to load payment settings");
        setSettings(data as PaymentSettings);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setNotice(err instanceof Error ? err.message : "Could not load payment settings.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const gatewayMeta = useMemo(() => {
    return GATEWAYS.map((g) => ({
      ...g,
      cfg: settings?.gateways[g.id],
    }));
  }, [settings]);

  function setGateway<K extends keyof PaymentSettings["gateways"][GatewayId]>(
    id: GatewayId,
    key: K,
    value: PaymentSettings["gateways"][GatewayId][K]
  ) {
    setSettings((s) => {
      if (!s) return s;
      return {
        ...s,
        gateways: {
          ...s.gateways,
          [id]: { ...s.gateways[id], [key]: value },
        },
      };
    });
  }

  function setField(id: GatewayId, fieldKey: string, value: string) {
    setSettings((s) => {
      if (!s) return s;
      const fields = { ...s.gateways[id].fields, [fieldKey]: value };
      return {
        ...s,
        gateways: {
          ...s.gateways,
          [id]: { ...s.gateways[id], fields },
        },
      };
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setNotice("");
    try {
      const res = await fetch("/api/payments/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Failed to save payment settings");
      setSettings(data as PaymentSettings);
      pushToast("Payment settings saved", "💾");
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Could not save payment settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="dashed-card animate-pulse rounded-3xl bg-white/70 p-10 text-center font-display text-lg font-semibold text-pink-deep">
        Loading payment settings… 💳
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="dashed-card rounded-3xl bg-white/70 p-10 text-center">
        <p className="font-display text-lg font-semibold text-pink-deep">Could not load settings 😢</p>
        <p className="mt-1 text-sm text-ink-soft">{notice}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {notice && (
        <p className="rounded-2xl border-2 border-pink/40 bg-blush-soft px-4 py-3 text-sm font-semibold text-pink-dark">
          {notice}
        </p>
      )}

      <div className="dashed-card rounded-3xl bg-white/70 p-6 text-sm text-ink">
        <p className="font-display text-base font-semibold text-pink-deep">⚙️ Payment gateways</p>
        <p className="mt-1.5 text-ink-soft">
          Toggle a gateway to make it available at checkout, paste your API keys from the provider dashboard, and pick a
          default. Keys are stored locally in{" "}
          <code className="rounded bg-blush/40 px-1.5 py-0.5 text-pink-deep">data/payment-settings.json</code> — masked
          in this panel, never shown to customers.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {gatewayMeta.map((gw) => (
          <section
            key={gw.id}
            className={`flex flex-col gap-5 rounded-[32px] border bg-grad-card p-6 shadow-pop-lg transition-all sm:p-7 ${
              gw.cfg?.enabled ? "border-gold/60" : "border-blush/50 opacity-95"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-pink-deep">
                  <span className="text-2xl">{gw.emoji}</span> {gw.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-ink-soft">{gw.blurb}</p>
              </div>
              <button
                type="button"
                onClick={() => setGateway(gw.id, "enabled", !gw.cfg?.enabled)}
                className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${
                  gw.cfg?.enabled ? "bg-grad-gold" : "bg-blush/60"
                }`}
                aria-label={`Toggle ${gw.name}`}
              >
                <span
                  className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${
                    gw.cfg?.enabled ? "left-7" : "left-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-ink-soft">Mode</span>
              {(["test", "live"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setGateway(gw.id, "mode", mode)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    gw.cfg?.mode === mode
                      ? "bg-pink-dark text-white shadow-sticker"
                      : "bg-white/70 text-ink-soft hover:bg-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              {gw.fields.map((field) => (
                <label key={field.key}>
                  <span className={labelCls}>
                    {field.label}
                    {field.required && <span className="text-pink-dark"> *</span>}
                  </span>
                  <input
                    type={field.type}
                    value={gw.cfg?.fields[field.key] ?? ""}
                    onChange={(e) => setField(gw.id, field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className={inputCls}
                    autoComplete="off"
                  />
                  {field.help && (
                    <span className="mt-1.5 block text-[11px] font-semibold text-ink-soft">{field.help}</span>
                  )}
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="flex flex-col gap-4 rounded-[32px] border border-blush/50 bg-grad-card p-6 shadow-pop-lg sm:p-7">
        <h2 className="font-display text-2xl font-semibold text-pink-deep">Default payment method</h2>
        <p className="-mt-2 text-xs font-semibold text-ink-soft">
          Pre-selected at checkout. Customers can still switch to another enabled method.
        </p>
        <select
          value={settings.defaultGateway}
          onChange={(e) =>
            setSettings((s) => (s ? { ...s, defaultGateway: e.target.value as PaymentSettings["defaultGateway"] } : s))
          }
          className={inputCls}
        >
          <option value="cod">Cash on Delivery</option>
          {GATEWAY_ORDER.map((id) => (
            <option key={id} value={id}>
              {gatewayDef(id).emoji} {gatewayDef(id).name}
            </option>
          ))}
        </select>
      </section>

      <div className="flex flex-wrap gap-4 border-t-2 border-dashed border-blush/60 pt-6">
        <Button type="submit" variant="gold" disabled={saving}>
          {saving ? "Saving…" : "Save payment settings"}
        </Button>
        <Button href="/admin" variant="ghost">Back to dashboard</Button>
      </div>
    </form>
  );
}
