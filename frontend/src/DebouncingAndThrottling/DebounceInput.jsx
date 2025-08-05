import React, { useEffect, useState } from 'react'
import useDebounce from './Debouncing '

export default function DebounceInput() {
    const [searchTerm, setSearchTerm] = useState('');

    const debouncingSearchTerm = useDebounce(searchTerm, 300)

    useEffect(() => {
        if (debouncingSearchTerm) {
            console.log('Search Term :', debouncingSearchTerm)
        } else {
            console.log('Something else')
        }
    }, [debouncingSearchTerm])

    return (
        <div className='text-center'>
            <input type='text' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                placeholder='Search Pokemon...' className='border min-w-[300px] px-1 py-1 rounded-md' />
        </div>
    )
}
