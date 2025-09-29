import React from 'react'
import { Counter } from '@/features/counter/components/counter'
import Link from 'next/link'

const PageA= () => {
  return (
    <>
        <h1>ページAです</h1>
        <Counter />
        <Link href="/">🏠 ホームへ戻る</Link>
    </>
  )
}

export default PageA