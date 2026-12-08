import React from 'react'
import { Hero } from '../components'
import ProductsContainer from '../components/ProductsContainer'
import { useLoaderData } from 'react-router-dom';

const Home = () => {
    const properties = useLoaderData();
    return (
        <>
            <Hero />
            <ProductsContainer properties={properties} />
        </>
    )
}

export default Home