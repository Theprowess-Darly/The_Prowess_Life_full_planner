const database = new Promise((resolve, reject) => {
  const r = indexedDB.open("ProwessLife", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("local");
  r.onsuccess = () => resolve(r.result);
  r.onerror = () => reject(r.error);
});
async function transaction(write) {
  const db = await database;
  return new Promise((resolve, reject) => {
    const tx = db.transaction("local", write ? "readwrite" : "readonly"),
      store = tx.objectStore("local");
    const req = write ? store.put(write, "data") : store.get("data");
    tx.oncomplete = () => resolve(req.result);
    tx.onabort = () => reject(tx.error);
  });
}
export const repository = {
  load: () => transaction(),
  save: (data) => transaction(data),
};
export const stamp = (row = {}) => ({
  id: crypto.randomUUID(),
  ...row,
  updatedAt: new Date().toISOString(),
});
export function validate(d) {
  const valid = (r) =>
    r &&
    typeof r.id === "string" &&
    !!r.id &&
    Number.isFinite(Date.parse(r.updatedAt));
  const date = (s) =>
    typeof s === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(s) &&
    Number.isFinite(Date.parse(s));
  const texts = (r, keys) =>
    keys.every((k) => r[k] == null || typeof r[k] === "string");
  const validRow = (r) =>
    valid(r) &&
    [
      "task",
      "habit",
      "day",
      "goal",
      "money",
      "idea",
      "category",
      "session",
      "content",
    ].includes(r.kind) &&
    typeof r.title === "string" &&
    date(r.date) &&
    (!r.deadline || date(r.deadline)) &&
    texts(r, [
      "win",
      "next",
      "thanks",
      "notes",
      "en",
      "quote",
      "ref",
      "minimum",
      "time",
      "steps",
      "color",
      "platform",
      "account",
      "to",
    ]) &&
    (!r.minutes || Number.isFinite(+r.minutes)) &&
    (r.kind !== "habit" ||
      (Array.isArray(r.days) &&
        r.days.every((n) => Number.isInteger(n) && n >= 0 && n < 7) &&
        (!r.checked || (Array.isArray(r.checked) && r.checked.every(date))))) &&
    (r.kind !== "money" ||
      ([0, 1, 2].includes(r.type) &&
        +r.amount > 0 &&
        Number.isFinite(+r.amount)));
  if (
    !valid(d) ||
    ![0, 1, 2].includes(d.theme) ||
    !texts(d, ["user", "brand", "focus", "wake", "bed"]) ||
    d.version !== 1 ||
    !Array.isArray(d.rows) ||
    !d.rows.every(validRow) ||
    !Number.isFinite(d.seconds) ||
    !Number.isFinite(d.duration) ||
    !Number.isFinite(d.end) ||
    new Set(d.rows.map((r) => r.id)).size !== d.rows.length
  )
    throw Error();
  return d;
}
