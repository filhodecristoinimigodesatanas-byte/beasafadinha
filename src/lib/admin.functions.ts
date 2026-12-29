import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const ADMIN_EMAIL = "cadubpsc@gmail.com";
const BUCKET = "fotografias";

async function getAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

function assertAdmin(email?: string) {
  if (email?.toLowerCase() !== ADMIN_EMAIL) {
    throw new Error("Acesso restrito ao administrador.");
  }
}

export const getAdminDashboard = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    assertAdmin(context.claims.email as string | undefined);
    const db = await getAdmin();
    const pageSize = 1000;
    const allRows: Array<{
      id: string;
      email: string;
      amount: number | string;
      currency: string;
      order_type: string;
      status: string;
      created_at: string;
      mp_payment_id: string | null;
    }> = [];
    for (let offset = 0; ; offset += pageSize) {
      const { data, error } = await db
        .from("mercado_pago_orders")
        .select("id,email,amount,currency,order_type,status,created_at,mp_payment_id")
        .order("created_at", { ascending: false })
        .range(offset, offset + pageSize - 1);
      if (error) throw new Error("Não foi possível carregar as compras.");
      const page = data ?? [];
      allRows.push(...page);
      if (page.length < pageSize) break;
    }
    const paid = allRows.filter((order) => order.status === "paid");
    return {
      orders: allRows.slice(0, 100),
      totalOrders: allRows.length,
      paidOrders: paid.length,
      revenue: paid.reduce((sum, order) => sum + Number(order.amount || 0), 0),
    };
  });

export const getAdminPhotos = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    assertAdmin(context.claims.email as string | undefined);
    const db = await getAdmin();
    const { data, error } = await db
      .from("photo_files")
      .select("id,bucket_id,file_path,title,is_active,sort_order,created_at")
      .order("sort_order", { ascending: true });
    if (error) throw new Error("Não foi possível carregar as fotos.");
    const photos = await Promise.all((data ?? []).map(async (photo) => {
      const { data: signed } = await db.storage.from(photo.bucket_id).createSignedUrl(photo.file_path, 900);
      return { ...photo, previewUrl: signed?.signedUrl ?? "" };
    }));
    return photos;
  });

export const uploadAdminPhoto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({
    title: z.string().trim().min(1).max(120),
    fileName: z.string().trim().min(1).max(180),
    contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/gif"]),
    base64: z.string().min(1).max(12_000_000),
  }).parse(data))
  .handler(async ({ data, context }) => {
    assertAdmin(context.claims.email as string | undefined);
    const db = await getAdmin();
    const binary = atob(data.base64);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    if (!bytes.length || bytes.length > 8 * 1024 * 1024) throw new Error("A imagem deve ter até 8 MB.");
    const safeName = data.fileName.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-120);
    const path = `${Date.now()}-${crypto.randomUUID()}-${safeName}`;
    const { error: uploadError } = await db.storage.from(BUCKET).upload(path, bytes, {
      contentType: data.contentType,
      upsert: false,
    });
    if (uploadError) throw new Error("Não foi possível enviar a foto. Verifique o bucket privado 'fotografias' no Supabase.");
    const { data: last } = await db.from("photo_files").select("sort_order").order("sort_order", { ascending: false }).limit(1).maybeSingle();
    const { error } = await db.from("photo_files").insert({
      bucket_id: BUCKET,
      file_path: path,
      title: data.title,
      is_active: true,
      sort_order: (last?.sort_order ?? 0) + 1,
    });
    if (error) {
      await db.storage.from(BUCKET).remove([path]);
      throw new Error("A foto foi enviada, mas não foi possível cadastrá-la na galeria.");
    }
    return { success: true };
  });

export const updateAdminPhoto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({
    id: z.string().uuid(),
    is_active: z.boolean().optional(),
    sort_order: z.number().int().min(0).optional(),
    title: z.string().trim().min(1).max(120).optional(),
  }).refine((value) => value.is_active !== undefined || value.sort_order !== undefined || value.title !== undefined).parse(data))
  .handler(async ({ data, context }) => {
    assertAdmin(context.claims.email as string | undefined);
    const db = await getAdmin();
    const { id, ...changes } = data;
    const { error } = await db.from("photo_files").update(changes).eq("id", id);
    if (error) throw new Error("Não foi possível atualizar a foto.");
    return { success: true };
  });

export const deleteAdminPhoto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    assertAdmin(context.claims.email as string | undefined);
    const db = await getAdmin();
    const { data: photo, error: findError } = await db.from("photo_files").select("bucket_id,file_path").eq("id", data.id).single();
    if (findError || !photo) throw new Error("Foto não encontrada.");
    const { error } = await db.from("photo_files").delete().eq("id", data.id);
    if (error) throw new Error("Não foi possível excluir a foto.");
    await db.storage.from(photo.bucket_id).remove([photo.file_path]);
    return { success: true };
  });
