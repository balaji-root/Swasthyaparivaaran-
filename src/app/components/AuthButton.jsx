"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabaseClient";

export default function AuthButton() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (mounted) {
        setUser(data.user || null);
        setLoading(false);
      }
    })();
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });
    return () => {
      sub.subscription?.unsubscribe?.();
      mounted = false;
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return <div className="w-24 h-9 rounded-full bg-card border border-default animate-pulse" />;
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/auth/login" className="text-muted hover:text-white hover:gradient-accent px-3 py-1 rounded-full">
          Log in
        </Link>
        <Link href="/auth/signup" className="gradient-accent text-white px-3 py-1 rounded-full">
          Sign up
        </Link>
      </div>
    );
  }

  const displayName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'User';

  return (
    <div className="flex items-center gap-3">
      <Link 
        href="/account" 
        className="text-muted hover:text-white hover:gradient-accent px-3 py-1 rounded-full flex items-center gap-2"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span className="hidden sm:inline">{displayName}</span>
      </Link>
      <button 
        onClick={handleSignOut} 
        className="text-muted hover:text-white hover:gradient-accent px-3 py-1 rounded-full"
      >
        Sign out
      </button>
    </div>
  );
}


