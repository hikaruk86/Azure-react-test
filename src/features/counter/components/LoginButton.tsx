"use client";

import { useAuth } from "@/features/counter/hooks";

export const LoginButton = () => {
  const { isLoggedIn, login, logout } = useAuth();

  return isLoggedIn ? (
    <button onClick={() => logout()}>ログアウト</button>
  ) : (
    <button onClick={() => login("dummy-token")}>ログイン</button>
  );
}