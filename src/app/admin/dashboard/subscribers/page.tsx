import { getSubscribers } from "../actions";

export const dynamic = "force-dynamic";

export default async function SubscribersPage() {
  const subscribers = await getSubscribers();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Newsletter subscribers ({subscribers.length})</h1>
      <div className="bg-background rounded-2xl border border-border divide-y divide-border">
        {subscribers.length === 0 && <p className="p-4 text-sm text-muted-foreground">No subscribers yet.</p>}
        {subscribers.map((s) => (
          <div key={s.id} className="flex justify-between gap-4 p-4 text-sm">
            <span className="break-all">{s.email}</span>
            <span className="text-muted-foreground shrink-0">{new Date(s.createdAt).toLocaleDateString("en-GB")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
