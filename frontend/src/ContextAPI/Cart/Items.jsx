import React from 'react'
import { useStateContext } from '../../../ContextProvider'
import Cart from './Cart'
const CartItems = [
    {
        name: 'MacBook Pro',
        price: 100000
    },
    {
        name: 'Mobile',
        price: 20000
    },
    {
        name: 'Pen Drive',
        price: 1000
    },
    {
        name: 'Laptop',
        price: 60000
    }
]

export default function Items({ name, price }) {

    const { items, setItems } = useStateContext();
    return (
        <div>
            <div className='flex items-center justify-start gap-2 p-2'>
                {CartItems.map((cart, index) => (
                    <div key={index} className='text-center space-y-1'>
                        <h1 className='font-semibold'>{cart.name}</h1>
                        <h3 className='text-green-500'>Price : <span className='font-semibold text-shadow-green-600'>${cart.price}</span></h3>
                        <button className='border px-3 py-0.5 rounded-sm font-semibold text-sm'
                            onClick={() => setItems([...items, { name: cart.name, price: cart.price }])}
                        >Add to Cart</button>
                    </div>
                ))}
            </div>

            <Cart />
        </div>
    )
}
