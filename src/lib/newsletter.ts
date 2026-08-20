import { promises as fs } from "node:fs";
import path from "node:path";

const FILE = path.join(process.cwd(), "data", "newsletter-subscribers.json");

interface Subscriber {
  email: string;
  subscribedAt: string;
}

async function load(): Promise<Subscriber[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as Subscriber[];
    return [];
  } catch {
    return [];
  }
}

async function save(list: Subscriber[]): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2), "utf8");
}

export async function subscribe(email: string): Promise<{ already: boolean }> {
  const clean = email.trim().toLowerCase();
  const list = await load();
  if (list.some((s) => s.email === clean)) return { already: true };
  list.push({ email: clean, subscribedAt: new Date().toISOString() });
  await save(list);
  return { already: false };
}
