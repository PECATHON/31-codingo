import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import type { User } from "@supabase/supabase-js";

const AuthContext = createContext<any>(null);

export function AuthProvider({ children }: any) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Load active session on page refresh
    supabase.auth.getSession().then(({ data }) => {
      setUser(data?.session?.user ?? null);
    });

    // Listen to login/logout state changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  // -----------------------------
  // GOOGLE LOGIN
  // -----------------------------
  async function loginWithGoogle() {
    return await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
  }

  // -----------------------------
  // EMAIL LOGIN
  // -----------------------------
  async function loginWithEmail(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return {
      user: data?.user ?? null,
      error: error?.message ?? null,
    };
  }

  // -----------------------------
  // EMAIL SIGNUP + NAME METADATA
  // -----------------------------
  async function signupWithEmail(
    email: string,
    password: string,
    metadata: any
  ) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata, // saves name inside user_metadata
      },
    });

    return {
      user: data?.user ?? null,
      error: error?.message ?? null,
    };
  }

  // -----------------------------
  // LOGOUT
  // -----------------------------
  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loginWithGoogle,
        loginWithEmail,
        signupWithEmail,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// -----------------------------
// HOOK: useAuth()
// -----------------------------
export function useAuth() {
  return useContext(AuthContext);
}
