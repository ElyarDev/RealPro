import React from 'react'

const SectionTitle = ({ text, header }) => {
    return (
        <div class="descover__top">
            <span class="text-top-text">{text}</span>
            <h3 class="heading-3">{header}</h3>
        </div>
    )
}

export default SectionTitle