export type Recording = {
  id: string;
  userId: string;
  activity: string;
  number: number;
  duration: number;
  created: string;
  mime: string;
  blob: Blob;
  transcript: string;
  goal: string;
  checks: boolean[];
};
function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("placement-speaklab-voice", 1);
    request.onupgradeneeded = () => {
      request.result
        .createObjectStore("attempts", { keyPath: "id" })
        .createIndex("owner", "userId");
      request.result.createObjectStore("drafts", { keyPath: "id" });
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}
async function run<T>(
  name: string,
  mode: IDBTransactionMode,
  callback: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(name, mode);
      const req = callback(tx.objectStore(name));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
export async function listRecords(user: string) {
  const values: Recording[] = await run("attempts", "readonly", (store) =>
    store.index("owner").getAll(user),
  );
  return values
    .filter((r) => r.userId === user)
    .sort((a, b) => b.created.localeCompare(a.created));
}
export async function addRecording(
  value: Omit<Recording, "number">,
): Promise<Recording> {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(["attempts", "drafts"], "readwrite");
      const drafts = tx.objectStore("drafts"),
        counter = value.userId + ":counter:" + value.activity;
      const lookup = drafts.get(counter);
      let saved: Recording;
      lookup.onsuccess = () => {
        const number = (Number(lookup.result?.text) || 0) + 1;
        saved = { ...value, number };
        drafts.put({ id: counter, text: String(number) });
        tx.objectStore("attempts").add(saved);
      };
      tx.oncomplete = () => resolve(saved);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
export async function editRecording(user: string, value: Recording) {
  if (value.userId !== user) throw new Error("Invalid recording owner");
  return run("attempts", "readwrite", (store) => store.put(value));
}
export async function deleteRecording(user: string, value: Recording) {
  if (value.userId !== user) throw new Error("Invalid recording owner");
  return run("attempts", "readwrite", (store) => store.delete(value.id));
}
export async function readDraft(user: string, activity: string) {
  const value = await run<{ text: string } | undefined>(
    "drafts",
    "readonly",
    (store) => store.get(user + ":draft:" + activity),
  );
  return value?.text ?? "";
}
export async function writeDraft(user: string, activity: string, text: string) {
  return run("drafts", "readwrite", (store) =>
    store.put({ id: user + ":draft:" + activity, text }),
  );
}
