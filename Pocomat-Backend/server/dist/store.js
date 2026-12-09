import { randomUUID } from "node:crypto";
import { jsonStore } from "./json-store.js";
export function createStore(file) {
    const db = jsonStore(file, () => []);
    return {
        list: db.get,
        add(kind, payload) {
            return db.update((records) => {
                const record = {
                    id: randomUUID(),
                    kind,
                    createdAt: new Date().toISOString(),
                    payload,
                    status: "new",
                    notes: "",
                };
                records.push(record);
                return record;
            });
        },
        update(id, changes) {
            return db.update((records) => {
                const record = records.find((r) => r.id === id);
                if (!record)
                    return null;
                Object.assign(record, changes, { updatedAt: new Date().toISOString() });
                return record;
            });
        },
    };
}
