import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let dbClient = null;

// Determine if we should run in mock mode
const isMockMode = 
  !supabaseUrl || 
  !supabaseAnonKey || 
  supabaseUrl === 'YOUR_SUPABASE_URL' || 
  supabaseAnonKey === 'YOUR_SUPABASE_ANON_KEY' || 
  supabaseUrl.trim() === '' || 
  supabaseAnonKey.trim() === '';

if (!isMockMode) {
  try {
    dbClient = createClient(supabaseUrl, supabaseAnonKey);
    console.info("Supabase client initialized successfully with live database connection.");
  } catch (error) {
    console.error("Failed to initialize Supabase client. Running in Mock fallback mode.", error);
  }
}

if (!dbClient) {
  console.info("🔌 MC² Website Backend: Running in LOCAL MOCK DATABASE mode (backed by localStorage). Form submissions will work locally without a live remote Supabase project.");
  
  const createMockChain = (tableName) => {
    return {
      insert: async (records) => {
        // Slow down slightly to simulate a network call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        try {
          const stored = localStorage.getItem(`mc2_db_${tableName}`);
          const list = stored ? JSON.parse(stored) : [];
          
          const newEntries = (Array.isArray(records) ? records : [records]).map(r => ({
            id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `mock-id-${Math.random().toString(36).substr(2, 9)}`,
            created_at: new Date().toISOString(),
            ...r
          }));
          
          const updated = [...list, ...newEntries];
          localStorage.setItem(`mc2_db_${tableName}`, JSON.stringify(updated));
          
          console.group(`💾 Mock DB Write: [${tableName}]`);
          console.log("Record count saved:", newEntries.length);
          console.table(newEntries);
          console.groupEnd();
          
          return { data: newEntries, error: null };
        } catch (err) {
          console.error(`Mock DB Write Error for table '${tableName}':`, err);
          return { data: null, error: err };
        }
      },
      select: async () => {
        // Slow down slightly to simulate a network call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        try {
          const stored = localStorage.getItem(`mc2_db_${tableName}`);
          const list = stored ? JSON.parse(stored) : [];
          return { data: list, error: null };
        } catch (err) {
          console.error(`Mock DB Read Error for table '${tableName}':`, err);
          return { data: null, error: err };
        }
      }
    };
  };

  dbClient = {
    from: (tableName) => createMockChain(tableName),
    isMock: true
  };
} else {
  dbClient.isMock = false;
}

export const supabase = dbClient;
