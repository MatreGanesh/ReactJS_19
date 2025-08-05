import React, { useEffect, useState } from 'react';

export default function Debouncing() {
    const [searchTerm, setSearchTerm] = useState('');
    const [data, setData] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);

    const useDebounce = (value, delay) => {
        const [debouncedValue, setDebouncedValue] = useState(value);

        useEffect(() => {
            const handler = setTimeout(() => {
                setDebouncedValue(value);
            }, delay);

            return () => clearTimeout(handler);
        }, [value, delay]);

        return debouncedValue;
    };

    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    useEffect(() => {
        // Fetch all users once on mount
        fetchUserApi();
    }, []);

    useEffect(() => {
        if (debouncedSearchTerm) {
            // Filter users client-side
            const filtered = data.filter(user =>
                user.firstName.toLowerCase().includes(debouncedSearchTerm.toLowerCase().trim()) ||
                user.lastName.toLowerCase().includes(debouncedSearchTerm.toLowerCase().trim())
            );
            setFilteredUsers(filtered);
        } else {
            setFilteredUsers(data);
        }
    }, [debouncedSearchTerm, data]);

    const fetchUserApi = () => {
        fetch(`https://dummyjson.com/users`)
            .then(res => res.json())
            .then(response => {
                setData(response.users); // Save only the users array
                setFilteredUsers(response.users); // Show all initially
            });
    };

    return (
        <div className='text-center'>
            <input
                type='text'
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder='Search User by First Name...'
                className='border min-w-[300px] px-1 py-1 rounded-md'
            />

            {filteredUsers.length > 0 ? (
                filteredUsers.map(user => (
                    <h1 key={user.id}>
                        {user.firstName} {user.lastName}
                    </h1>
                ))
            ) : (
                <h1 className='text-xl text-red-400'>Data Not Found</h1>
            )}
        </div>
    );
}
