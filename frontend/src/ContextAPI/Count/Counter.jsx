import React, { useContext } from 'react'
import { useStateContext } from '../../../ContextProvider'

export default function Counter() {

    const { count, setCount } = useStateContext();

    return (
        <div className='space-x-2'>
            <button className='border px-4 py-1 rounded-sm cursor-pointer' onClick={() => setCount(count + 1)}>Increment</button>
            <button className='border px-4 py-1 rounded-sm cursor-pointer' onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
    )
}
