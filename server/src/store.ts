import { randomUUID } from "node:crypto";
import { jsonStore } from "./json-store.js";
export interface RequestRecord {
  id: string;
  kind: string;
  createdAt: string;
  payload: Record<string, string | undefined>;
  status?: "new" | "in-progress" | "resolved" | "archived";
  notes?: string;
  updatedAt?: string;
}
export function createStore(file: string) {
  const db = jsonStore<RequestRecord[]>(file, () => []);
  return {
    list: db.get,
    add(kind: string, payload: RequestRecord["payload"]) {
      return db.update((records) => {
        const record = {
          id: randomUUID(),
          kind,
          createdAt: new Date().toISOString(),
          payload,
          status: "new" as const,
          notes: "",
        };
        records.push(record);
        return record;
      });
    },
    update(id: string, changes: Pick<RequestRecord, "status" | "notes">) {
      return db.update((records) => {
        const record = records.find((r) => r.id === id);
        if (!record) return null;
        Object.assign(record, changes, { updatedAt: new Date().toISOString() });
        return record;
      });
    },
  };
}
