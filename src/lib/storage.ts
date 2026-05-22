import type { Retrospective } from "./types";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "retrospectives.json");

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readAll(): Record<string, Retrospective> {
  ensureDataDir();
  if (!existsSync(FILE)) return {};
  try {
    return JSON.parse(readFileSync(FILE, "utf-8"));
  } catch {
    return {};
  }
}

function writeAll(data: Record<string, Retrospective>) {
  ensureDataDir();
  writeFileSync(FILE, JSON.stringify(data, null, 2), "utf-8");
}

export function saveRetrospective(retro: Retrospective): void {
  const all = readAll();
  all[retro.slug] = retro;
  if (retro.id) all[retro.id] = retro;
  writeAll(all);
}

export function getRetrospectiveBySlug(slug: string): Retrospective | null {
  const all = readAll();
  return all[slug] ?? null;
}

export function getRetrospectiveById(id: string): Retrospective | null {
  const all = readAll();
  return all[id] ?? null;
}
