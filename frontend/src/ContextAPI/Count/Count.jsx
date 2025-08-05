import React, { useContext } from 'react'
import Counter from './Counter'
import { useStateContext } from '../../../ContextProvider'

export default function Count() {

    const { count } = useStateContext();

    return (
        <div className='flex items-center justify-center'>
            <div className=' space-y-3'>
                <h1 className='text-center text-xl'>Count is {count}</h1>
                <Counter />
            </div>
        </div>
    )
}
