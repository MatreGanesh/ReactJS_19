import React from 'react'
import { useStateContext } from '../../../ContextProvider'

export default function Cart() {

    const { items } = useStateContext();

    const total = items.reduce((acc, item) => acc + Number(item.price), 0);


    return (
        <div className='space-y-3'>
            <h1 className='font-bold text-2xl'>Cart</h1>
            <h5 className='font-bold text-green-700'>Total Bill : ${total}</h5>
            {items.map((item, index) => (
                <ul key={index}>
                    <li>{item.name} - ${item.price}  </li>
                </ul>
            ))}
        </div>
    )
}
