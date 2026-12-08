import React from 'react'
import Products from './Products'
import SectionTitle from './SectionTitle'
import FullButton from './FullButton'

const ProductsContainer = ({ properties }) => {
    return (
        <section className="descover-section">
            <div className="descover">
                <SectionTitle
                    text="Discover our properties"
                    header="Latest properties"
                />

                <div className="descover__items">
                    {properties.map((property) => (
                        <Products
                            key={property.id}
                            property={property}
                        />
                    ))}
                </div>

                <FullButton text='View All' />
            </div>
        </section>
    )
}

export default ProductsContainer