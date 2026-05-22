import type { Retrospective } from "./types";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase/admin";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import path from "path";

// --- Fallback local (dev sem Supabase) ---
const DATA_DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "retrospectives.json");

type DbRow = {
  id: string;
  slug: string;
  paid: boolean;
  created_at: string;
  basics: Retrospective["basics"];
  story: Retrospective["story"];
  personality: Retrospective["personality"];
  photos: Retrospective["photos"];
  generated: Retrospective["generated"] | null;
  payment_provider?: string | null;
  payment_session_id?: string | null;
  paid_at?: string | null;
};

function rowToRetro(row: DbRow): Retrospective {
  return {
    id: row.id,
    slug: row.slug,
    createdAt: row.created_at,
    paid: row.paid,
    basics: row.basics,
    story: row.story,
    personality: row.personality,
    photos: row.photos ?? [],
    generated: row.generated ?? undefined,
  };
}

function retroToRow(
  retro: Retrospective,
  extra?: Partial<DbRow>
): Record<string, unknown> {
  return {
    id: retro.id,
    slug: retro.slug,
    paid: retro.paid,
    basics: retro.basics,
    story: retro.story,
    personality: retro.personality,
    photos: retro.photos,
    generated: retro.generated ?? null,
    ...extra,
  };
}

// --- Local file storage ---
function ensureDataDir() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
}

function readAllLocal(): Record<string, Retrospective> {
  ensureDataDir();
  if (!existsSync(FILE)) return {};
  try {
    return JSON.parse(readFileSync(FILE, "utf-8"));
  } catch {
    return {};
  }
}

function writeAllLocal(data: Record<string, Retrospective>) {
  ensureDataDir();
  writeFileSync(FILE, JSON.stringify(data, null, 2), "utf-8");
}

// --- Public API ---

export async function getRetrospectiveBySlug(
  slug: string
): Promise<Retrospective | null> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("retrospectives")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      console.error("[supabase] getRetrospectiveBySlug:", error.message);
      return null;
    }
    if (!data) return null;
    return rowToRetro(data as DbRow);
  }

  const all = readAllLocal();
  return all[slug] ?? null;
}

export async function getRetrospectiveById(
  id: string
): Promise<Retrospective | null> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("retrospectives")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error || !data) return null;
    return rowToRetro(data as DbRow);
  }

  const all = readAllLocal();
  return all[id] ?? null;
}

export async function saveRetrospective(retro: Retrospective): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("retrospectives").upsert(
      retroToRow(retro),
      { onConflict: "slug" }
    );

    if (error) {
      console.error("[supabase] saveRetrospective:", error.message);
      throw new Error(error.message);
    }
    return;
  }

  const all = readAllLocal();
  all[retro.slug] = retro;
  if (retro.id) all[retro.id] = retro;
  writeAllLocal(all);
}

export async function saveRetrospectivePaid(
  retro: Retrospective,
  sessionId: string,
  provider = "mock"
): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();

    const { error: retroError } = await supabase
      .from("retrospectives")
      .upsert(
        retroToRow(retro, {
          paid: true,
          paid_at: new Date().toISOString(),
          payment_session_id: sessionId,
          payment_provider: provider,
        }),
        { onConflict: "slug" }
      );

    if (retroError) throw new Error(retroError.message);

    const { error: sessionError } = await supabase
      .from("payment_sessions")
      .update({
        status: "paid",
        confirmed_at: new Date().toISOString(),
      })
      .eq("session_id", sessionId);

    if (sessionError) {
      console.warn("[supabase] payment_sessions update:", sessionError.message);
    }
    return;
  }

  await saveRetrospective({ ...retro, paid: true });
}

export async function createPaymentSessionRecord(params: {
  slug: string;
  sessionId: string;
  method: "pix" | "card";
  amountCents: number;
  provider?: string;
}): Promise<void> {
  if (!isSupabaseConfigured()) return;

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("payment_sessions").insert({
    slug: params.slug,
    session_id: params.sessionId,
    method: params.method,
    amount_cents: params.amountCents,
    status: "pending",
    provider: params.provider ?? "mock",
  });

  if (error) {
    console.error("[supabase] createPaymentSession:", error.message);
    throw new Error(error.message);
  }
}
