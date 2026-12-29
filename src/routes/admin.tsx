import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import {
  deleteAdminPhoto,
  getAdminDashboard,
  getAdminPhotos,
  updateAdminPhoto,
  uploadAdminPhoto,
} from "@/lib/admin.functions";

type Dashboard = Awaited<ReturnType<typeof getAdminDashboard>>;
type Photo = Awaited<ReturnType<typeof getAdminPhotos>>[number];
type Tab = "overview" | "orders" | "photos";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Administração — Bea Pereira" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: AdminPage,
});

function money(amount: number, currency = "BRL") {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(Number(amount || 0));
}

function AdminPage() {
  const [email, setEmail] = useState("cadubpsc@gmail.com");
  const [password, setPassword] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function refresh() {
    setBusy(true);
    setMessage("");
    try {
      const [summary, gallery] = await Promise.all([getAdminDashboard(), getAdminPhotos()]);
      setDashboard(summary);
      setPhotos(gallery);
      setSignedIn(true);
    } catch (error) {
      setSignedIn(false);
      setMessage(error instanceof Error ? error.message : "Não foi possível carregar o painel.");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    let alive = true;
    supabase.auth.getSession().then(({ data }) => {
      if (alive && data.session) void refresh();
    });
    return () => { alive = false; };
  }, []);

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setPassword("");
    if (error) {
      setMessage("Não foi possível entrar. Confira o e-mail e a senha cadastrados no Supabase.");
      setBusy(false);
      return;
    }
    await refresh();
  }

  async function logout() {
    await supabase.auth.signOut();
    setSignedIn(false);
    setDashboard(null);
    setPhotos([]);
  }

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || !title.trim()) return;
    if (file.size > 8 * 1024 * 1024) {
      setMessage("A imagem deve ter até 8 MB.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Falha ao ler a imagem."));
        reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
        reader.readAsDataURL(file);
      });
      await uploadAdminPhoto({ data: {
        title: title.trim(),
        fileName: file.name,
        contentType: file.type as "image/jpeg" | "image/png" | "image/webp" | "image/gif",
        base64,
      } });
      setTitle("");
      setFile(null);
      const picker = document.getElementById("admin-photo-file") as HTMLInputElement | null;
      if (picker) picker.value = "";
      setPhotos(await getAdminPhotos());
      setMessage("Foto adicionada à galeria.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível enviar a foto.");
    } finally {
      setBusy(false);
    }
  }

  async function togglePhoto(photo: Photo) {
    setBusy(true);
    try {
      await updateAdminPhoto({ data: { id: photo.id, is_active: !photo.is_active } });
      setPhotos(await getAdminPhotos());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Falha ao atualizar a foto.");
    } finally {
      setBusy(false);
    }
  }

  async function movePhoto(index: number, direction: -1 | 1) {
    const next = index + direction;
    if (next < 0 || next >= photos.length) return;
    setBusy(true);
    try {
      const currentOrder = photos[index].sort_order;
      const nextOrder = photos[next].sort_order;
      const temporaryOrder = Math.max(...photos.map((photo) => photo.sort_order), 0) + 1;
      await updateAdminPhoto({ data: { id: photos[index].id, sort_order: temporaryOrder } });
      await updateAdminPhoto({ data: { id: photos[next].id, sort_order: currentOrder } });
      await updateAdminPhoto({ data: { id: photos[index].id, sort_order: nextOrder } });
      setPhotos(await getAdminPhotos());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Falha ao reordenar.");
    } finally {
      setBusy(false);
    }
  }

  async function removePhoto(photo: Photo) {
    if (!window.confirm(`Excluir a foto "${photo.title}"? Essa ação não pode ser desfeita.`)) return;
    setBusy(true);
    try {
      await deleteAdminPhoto({ data: { id: photo.id } });
      setPhotos(await getAdminPhotos());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Falha ao excluir.");
    } finally {
      setBusy(false);
    }
  }

  if (!signedIn) {
    return (
      <main className="stage-glow flex min-h-screen items-center justify-center px-5 py-12">
        <section className="w-full max-w-md border border-primary/25 bg-card p-7 shadow-2xl sm:p-9">
          <p className="eyebrow text-primary">Área restrita</p>
          <h1 className="text-display mt-3 text-3xl">Painel administrativo</h1>
          <p className="mt-2 text-sm text-muted-foreground">Entre com a conta de administradora cadastrada no Supabase.</p>
          <form onSubmit={login} className="mt-7 space-y-4">
            <label className="block text-sm">E-mail
              <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full border border-border bg-background px-3 py-3" required />
            </label>
            <label className="block text-sm">Senha
              <input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full border border-border bg-background px-3 py-3" required />
            </label>
            <button disabled={busy} className="w-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50">{busy ? "Entrando..." : "Entrar"}</button>
          </form>
          {message && <p role="alert" className="mt-4 text-sm text-destructive">{message}</p>}
          <a href="/" className="mt-6 inline-block text-xs text-muted-foreground underline">Voltar ao site</a>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-7 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div><p className="eyebrow text-primary">Bea Pereira</p><h1 className="text-display mt-2 text-3xl">Administração</h1><p className="mt-1 text-xs text-muted-foreground">{email}</p></div>
          <button onClick={logout} className="border border-border px-4 py-2 text-xs uppercase tracking-wider">Sair</button>
        </header>
        <nav className="flex flex-wrap gap-2 py-6" aria-label="Seções administrativas">
          {(["overview", "orders", "photos"] as const).map((item) => (
            <button key={item} onClick={() => setTab(item)} className={`border px-4 py-2 text-xs uppercase tracking-wider ${tab === item ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>
              {item === "overview" ? "Visão geral" : item === "orders" ? "Compras" : "Fotos"}
            </button>
          ))}
          <button onClick={() => void refresh()} disabled={busy} className="ml-auto border border-border px-4 py-2 text-xs">Atualizar</button>
        </nav>
        {message && <p role="status" className="mb-5 border border-primary/30 p-3 text-sm">{message}</p>}
        {busy && <p className="mb-4 text-xs text-muted-foreground">Processando...</p>}

        {tab === "overview" && dashboard && (
          <section>
            <h2 className="text-display mb-4 text-2xl">Resumo das vendas</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <Metric label="Faturamento pago" value={money(dashboard.revenue)} />
              <Metric label="Pagamentos aprovados" value={String(dashboard.paidOrders)} />
              <Metric label="Pedidos registrados" value={String(dashboard.totalOrders)} />
            </div>
            <h3 className="mt-9 mb-3 text-lg font-medium">Compras recentes</h3>
            <OrdersTable orders={dashboard.orders.slice(0, 5)} />
          </section>
        )}

        {tab === "orders" && dashboard && (
          <section><h2 className="text-display mb-4 text-2xl">Pedidos recentes (até 100)</h2><OrdersTable orders={dashboard.orders} /></section>
        )}

        {tab === "photos" && (
          <section>
            <h2 className="text-display mb-4 text-2xl">Adicionar fotos à galeria</h2>
            <form onSubmit={upload} className="mb-8 grid gap-3 border border-border bg-card p-4 sm:grid-cols-[1fr_1.5fr_auto] sm:items-end">
              <label className="text-sm">Nome da foto
                <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Rosa vermelha" className="mt-2 w-full border border-border bg-background px-3 py-3" required />
              </label>
              <label className="text-sm">Arquivo (JPG, PNG, WEBP ou GIF; até 8 MB)
                <input id="admin-photo-file" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => setFile(event.target.files?.[0] ?? null)} className="mt-2 block w-full text-xs" required />
              </label>
              <button disabled={busy || !file} className="bg-primary px-5 py-3 text-xs font-medium text-primary-foreground disabled:opacity-50">Enviar foto</button>
            </form>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo, index) => (
                <article key={photo.id} className="overflow-hidden border border-border bg-card">
                  {photo.previewUrl ? <img src={photo.previewUrl} alt={photo.title} className="aspect-[4/3] w-full object-cover" /> : <div className="flex aspect-[4/3] items-center justify-center bg-muted text-sm text-muted-foreground">Prévia indisponível</div>}
                  <div className="p-4">
                    <p className="truncate text-sm font-medium">{photo.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{photo.is_active ? "Publicada para clientes com acesso" : "Oculta da galeria"}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button disabled={busy} onClick={() => void togglePhoto(photo)} className="border border-border px-3 py-2 text-xs">{photo.is_active ? "Desativar" : "Ativar"}</button>
                      <button disabled={busy || index === 0} onClick={() => void movePhoto(index, -1)} className="border border-border px-3 py-2 text-xs" aria-label="Mover para cima">↑</button>
                      <button disabled={busy || index === photos.length - 1} onClick={() => void movePhoto(index, 1)} className="border border-border px-3 py-2 text-xs" aria-label="Mover para baixo">↓</button>
                      <button disabled={busy} onClick={() => void removePhoto(photo)} className="ml-auto border border-destructive/50 px-3 py-2 text-xs text-destructive">Excluir</button>
                    </div>
                  </div>
                </article>
              ))}
              {photos.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma foto cadastrada ainda.</p>}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="border border-border bg-card p-5"><p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p><p className="text-display mt-3 text-2xl">{value}</p></div>;
}

function OrdersTable({ orders }: { orders: Dashboard["orders"] }) {
  return (
    <div className="overflow-x-auto border border-border">
      <table className="w-full min-w-[650px] text-left text-sm">
        <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="p-3">E-mail</th><th className="p-3">Valor</th><th className="p-3">Tipo</th><th className="p-3">Status</th><th className="p-3">Data</th></tr></thead>
        <tbody>{orders.map((order) => <tr key={order.id} className="border-t border-border"><td className="p-3">{order.email}</td><td className="p-3">{money(order.amount, order.currency)}</td><td className="p-3">{order.order_type === "subscription" ? "Mensal" : "Compra"}</td><td className="p-3">{order.status}</td><td className="p-3">{new Date(order.created_at).toLocaleString("pt-BR")}</td></tr>)}
          {orders.length === 0 && <tr><td colSpan={5} className="p-5 text-center text-muted-foreground">Nenhuma compra encontrada.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
