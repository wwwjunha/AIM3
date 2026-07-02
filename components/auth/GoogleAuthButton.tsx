"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { hasSupabaseConfig } from "@/lib/supabase/config";

type AuthUser = {
  email?: string;
};

export function GoogleAuthButton() {
  const supabaseReady = hasSupabaseConfig();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!supabaseReady) {
      setIsLoading(false);
      return;
    }

    const supabase = createClient();

    const loadUser = async () => {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      setUser(currentUser ? { email: currentUser.email } : null);
      setIsLoading(false);
    };

    void loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { email: session.user.email } : null);
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabaseReady]);

  const handleGoogleLogin = async () => {
    if (!supabaseReady) {
      setErrorMessage("Supabase 환경변수가 아직 설정되지 않았습니다.");
      return;
    }

    const supabase = createClient();
    setIsSubmitting(true);
    setErrorMessage("");

    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(window.location.pathname)}`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
      },
    });

    if (error) {
      setErrorMessage("구글 로그인 연결에 실패했습니다.");
      setIsSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabaseReady) {
      return;
    }

    const supabase = createClient();
    setIsSubmitting(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setErrorMessage("로그아웃에 실패했습니다.");
      setIsSubmitting(false);
      return;
    }

    setUser(null);
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/70">
        로그인 확인 중
      </div>
    );
  }

  if (!supabaseReady) {
    return (
      <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/70">
        로그인 준비 중
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end gap-2">
      {user ? (
        <div className="flex flex-wrap items-center justify-end gap-2">
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">
            {user.email ?? "로그인됨"}
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={isSubmitting}
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            로그아웃
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isSubmitting}
          className="gold-button rounded-full px-4 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
        >
          Google 로그인
        </button>
      )}

      {errorMessage ? <p className="text-xs text-rose-300">{errorMessage}</p> : null}
    </div>
  );
}
