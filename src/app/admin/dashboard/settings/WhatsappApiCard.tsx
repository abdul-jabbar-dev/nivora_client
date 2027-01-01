"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { getWhatsappConfig, saveWhatsappConfig } from "@/lib/adminActions";

const input = "flex h-11 w-full rounded-md border border-border bg-background px-3 py-2 text-sm";

export function WhatsappApiCard() {
  const [config, setConfig] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getWhatsappConfig().then(setConfig).catch((e) => toast.error(e.message));
  }, []);

  if (!config) return null;

  const save = async (data: Record<string, unknown>) => {
    setSaving(true);
    try {
      setConfig(await saveWhatsappConfig(data));
      toast.success("WhatsApp API saved");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const field = (name: string, label: string, placeholder = "", type = "text") => (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      <input name={name} type={type} autoComplete="off" className={input} placeholder={placeholder} defaultValue={config[name] ?? ""} />
    </div>
  );
  const saved = (has: boolean) => (has ? "Saved. Leave empty to keep it" : "");

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); save(Object.fromEntries(new FormData(e.currentTarget)) as Record<string, unknown>); }}
      className="mt-10 space-y-4 border-t border-border pt-8"
    >
      <div>
        <h3 className="text-lg font-medium">WhatsApp Business API (optional)</h3>
        <p className="text-sm text-muted-foreground">
          {config.enabled ? "Connected: new orders go to your WhatsApp number automatically." : "Paste the two values from Meta and save. New orders then go to your WhatsApp number automatically."}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {field("accessToken", "Access token", saved(config.hasAccessToken), "password")}
        {field("phoneNumberId", "Phone number ID")}
      </div>
      <details className="space-y-4">
        <summary className="cursor-pointer text-sm text-muted-foreground">Advanced (not needed to get orders)</summary>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          {field("adminNumber", "Send orders to another number", "8801...")}
          {field("templateName", "Message template name")}
          {field("verifyToken", "Webhook verify token")}
          {field("appSecret", "App secret (webhook)", saved(config.hasAppSecret), "password")}
        </div>
        <p className="text-sm text-muted-foreground break-all">Webhook URL: {config.webhookUrl}</p>
      </details>
      <div className="flex justify-end gap-2">
        {config.enabled && (
          <Button type="button" variant="outline" disabled={saving} onClick={() => save({ enabled: false })}>Disconnect</Button>
        )}
        <Button type="submit" disabled={saving} className="h-11 px-8">{saving ? "Saving..." : "Save WhatsApp API"}</Button>
      </div>
    </form>
  );
}
