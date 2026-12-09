import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
export function jsonStore(file, initial) {
    let queue = Promise.resolve();
    async function read() {
        try {
            return JSON.parse(await readFile(file, "utf8"));
        }
        catch (error) {
            if (error.code === "ENOENT")
                return initial();
            throw error;
        }
    }
    return {
        async get() {
            await queue.catch(() => { });
            return read();
        },
        update(mutate) {
            const task = queue
                .catch(() => { })
                .then(async () => {
                const value = await read(), result = mutate(value);
                await mkdir(path.dirname(file), { recursive: true });
                const temp = file + "." + randomUUID() + ".tmp";
                await writeFile(temp, JSON.stringify(value, null, 2) + "\n", {
                    mode: 0o600,
                });
                await rename(temp, file);
                return result;
            });
            queue = task;
            return task;
        },
    };
}
