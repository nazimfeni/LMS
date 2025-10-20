import React, { useState, useEffect } from 'react';

const TestPage = () => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:8000/api/me', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            setData(data);
        })
        .catch(error => {
            setError(error);
        });
    }, []);

    return (
        <div>
            <h1>Test Page</h1>
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
            {error && <pre>{JSON.stringify(error, null, 2)}</pre>}
        </div>
    );
};

export default TestPage;