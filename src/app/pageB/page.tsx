import React from 'react'
import { Counter } from '@/features/counter/components/counter'
import Link from 'next/link'

const PageB= () => {
  return (
    <>
        <h1>ページBです</h1>
        <Counter />
        <Link href="/">🏠 ホームへ戻る</Link>
    </>
  )
}

export default PageB