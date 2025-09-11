export async function save(key: string, value: unknown): Promise<void> {
  const db = await open();
  const tx = db.transaction('vault', 'readwrite');
  tx.objectStore('vault').put(value, key);
}

export async function load<T>(key: string): Promise<T | undefined> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const req = db.transaction('vault').objectStore('vault').get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

async function open(): Promise<IDBDatabase> {
  return await new Promise((resolve, reject) => {
    const req = indexedDB.open('oneclick-apply', 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore('vault');
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
