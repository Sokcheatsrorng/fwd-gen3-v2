
'use client'

import { useAppSelector } from '@/redux/hooks'

export default function CounterResult() {
  const count = useAppSelector(state => state.counter.value)//ចាប់តម្លៃនៃការ update state
  return (
    <h1 className='bg-red-500 text-8xl'>
          Counter: {count}
    </h1>
  )
}
