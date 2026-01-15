import { useQuery } from '@tanstack/react-query';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';

const fetchData = async () => {
const response = await fetch('https://dummyjson.com/products');
const data = await response.json();
console.log(data);
return data.products;
}

function Products() {
    const cardStyle = {
        border: '1px solid #ddd',
        borderRadius: '8px',
        width: '200px',
        padding: '16px',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        backgroundColor: '#fff',
        margin: '16px',
    };

    const imageStyle = {
        width: '100%',
        height: '150px',
        objectFit: 'cover',
        borderRadius: '8px',
    };

    const nameStyle = {
        fontSize: '18px',
        fontWeight: 'bold',
        margin: '8px 0',
        textDecoration: 'none'
    };

    const priceStyle = {
        fontSize: '16px',
        color: '#00b894',
        margin: '8px 0',
    };


    //use React Query,staletime is used for not  staleTime option is used to control how long data remains fresh in the cache before it is considered "stale." While the data is fresh, React Query will not refetch it unless a new request is triggered.
    const {data:products,error,isLoading}=useQuery({
        queryKey:["products"],
        queryFn:fetchData,
        staleTime:60*1000,
    })
    if(isLoading)
    {
        return <div>Loading...!</div>
    }

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {products?.map((product) => (
                <div key={product.id} style={cardStyle}>
                    <img 
                        src={product.thumbnail} 
                        alt={product.name} 
                        style={imageStyle} 
                    />
                    <Link to={`/products/${product.id}`} style={nameStyle}>{product.title}</Link>
                    <div style={priceStyle}>${product.price}</div>
                </div>
            ))}
        </div>
    );
}

export default Products;
