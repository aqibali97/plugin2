
import { LocalIngredientRecord } from '../types';

const DB_NAME = 'NutriLabelDB';
const STORE_NAME = 'ingredients';
const VERSION = 2;

export const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
        store.createIndex('name_search', 'name_search', { unique: false });
        store.createIndex('category', 'category', { unique: false });
      } else {
        const store = (event.target as IDBOpenDBRequest).transaction?.objectStore(STORE_NAME);
        if (store && !store.indexNames.contains('name_search')) {
          store.createIndex('name_search', 'name_search', { unique: false });
        }
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const bulkAddIngredients = async (records: LocalIngredientRecord[]): Promise<void> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    records.forEach(record => {
      // Fix: Use correct property names according to LocalIngredientRecord interface
      const normalizedRecord = {
        ...record,
        name_search: record.name.toLowerCase(),
        calories: Number(record.calories) || 0,
        protein: Number(record.protein) || 0,
        totalFat: Number(record.totalFat) || 0,
        totalCarb: Number(record.totalCarb) || 0,
        sodium: Number(record.sodium) || 0,
        dietaryFiber: Number(record.dietaryFiber) || 0,
      };
      store.add(normalizedRecord);
    });
    
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
};

export const searchIngredients = async (query: string, page: number = 1, pageSize: number = 10): Promise<{ results: LocalIngredientRecord[], total: number }> => {
  const db = await initDB();
  const lowerQuery = query.toLowerCase().trim();
  
  // Get total count for this specific query first
  const total = await getFilteredCount(query);

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const index = store.index('name_search');
    const results: LocalIngredientRecord[] = [];
    
    const range = lowerQuery 
      ? IDBKeyRange.bound(lowerQuery, lowerQuery + '\uffff')
      : null;

    const request = index.openCursor(range, lowerQuery ? 'next' : 'prev');
    let skipped = false;
    const offset = (page - 1) * pageSize;

    request.onsuccess = (event) => {
      const cursor = (event.target as IDBRequest<IDBCursorWithValue>).result;
      
      if (!cursor) {
        resolve({ results, total });
        return;
      }

      if (!skipped && offset > 0) {
        skipped = true;
        cursor.advance(offset);
        return;
      }

      results.push(cursor.value);
      
      if (results.length < pageSize) {
        cursor.continue();
      } else {
        resolve({ results, total });
      }
    };
    request.onerror = () => reject(request.error);
  });
};

export const getFilteredCount = async (query: string): Promise<number> => {
  const db = await initDB();
  const lowerQuery = query.toLowerCase().trim();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const index = store.index('name_search');
    
    const range = lowerQuery 
      ? IDBKeyRange.bound(lowerQuery, lowerQuery + '\uffff')
      : null;

    const request = index.count(range);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const getStats = async (): Promise<{ count: number }> => {
  const db = await initDB();
  const transaction = db.transaction(STORE_NAME, 'readonly');
  const store = transaction.objectStore(STORE_NAME);
  const request = store.count();
  return new Promise((resolve) => {
    request.onsuccess = () => resolve({ count: request.result });
  });
};

export const clearDatabase = async (): Promise<void> => {
  const db = await initDB();
  const transaction = db.transaction(STORE_NAME, 'readwrite');
  const store = transaction.objectStore(STORE_NAME);
  store.clear();
};
