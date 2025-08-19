// Mock Supabase client for development
export const supabase = {
  from: (table: string) => ({
    select: (columns: string) => ({
      order: (column: string, options: any) => ({
        then: (callback: any) => callback({ data: [], error: null })
      })
    }),
    insert: (data: any) => ({
      then: (callback: any) => callback({ error: null })
    }),
    update: (data: any) => ({
      eq: (column: string, value: any) => ({
        then: (callback: any) => callback({ error: null })
      })
    }),
    delete: () => ({
      eq: (column: string, value: any) => ({
        then: (callback: any) => callback({ error: null })
      })
    })
  }),
  auth: {
    getSession: () => Promise.resolve({ data: { session: null } }),
    onAuthStateChange: (callback: any) => ({
      data: { subscription: { unsubscribe: () => {} } }
    }),
    signUp: (data: any) => Promise.resolve({ error: null }),
    signInWithPassword: (data: any) => Promise.resolve({ error: null }),
    signOut: () => Promise.resolve({ error: null })
  }
};