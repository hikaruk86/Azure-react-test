"use client";

import { Counter } from "@/features/counter/components/counter";
import { LoginButton } from "@/features/counter/components/LoginButton";
import Link from "next/link";

const Main = () => {
  return (
    <main>
      <h1 className="text-green-500">カウンター</h1>
      <Counter />
      <nav>
        <Link href="/pageA">➡ ページA</Link><br />
        <Link href="/pageB">➡ ページB</Link>
      </nav>
      <h1 className="text-blue-500">ボタン</h1>
      <LoginButton />
    </main>
  );}
export default Main;
