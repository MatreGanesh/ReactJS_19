import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <div>
            <nav>
                <ul className='flex items-center'>
                    <li className='px-3 py-1 text-red-700'>
                        <NavLink to={'/count'}
                            className={({ isActive }) =>
                                isActive ? 'border-b-2 border-red-700' : ''
                            }>
                            Counter
                        </NavLink>
                    </li>
                    <li className='px-3 py-1 text-red-700'>
                        <NavLink to={'/items'}
                            className={({ isActive }) =>
                                isActive ? 'border-b-2 border-red-700' : ''
                            }>
                            Cart Items
                        </NavLink>
                    </li>
                    <li className='px-3 py-1 text-red-700'>
                        <NavLink to={'/debounce'}
                            className={({ isActive }) =>
                                isActive ? 'border-b-2 border-red-700' : ''
                            }>
                            Debounce
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </div>
    )
}
