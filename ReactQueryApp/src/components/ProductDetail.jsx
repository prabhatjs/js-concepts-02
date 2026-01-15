import React from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';

// Modify fetchData to accept productId as an argument
const fetchData = async (productId) => {
    const response = await fetch(`https://dummyjson.com/products/${productId}`);
    const data = await response.json();
    console.log(data);
    return data;
};

function ProductDetail() {
    // Destructure productId from useParams correctly
    const { productId } = useParams();
    console.log(productId);

    const { data: product, error, isLoading } = useQuery({
        queryKey: ["product", productId],
        queryFn: () => fetchData(productId),  // Pass productId to fetchData
        staleTime: 60 * 1000,
    });

    if (isLoading) {
        return <div>Loading...!</div>;
    }

    if (error) {
        return <div>{error.message}</div>;
    }

    return (
        <div>
            <h1>{product.title}</h1>
        </div>
    );
}

export default ProductDetail;
