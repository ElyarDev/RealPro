import React from 'react'
import heroImage from '../../assets/img/hero-img.png';
import FullButton from './FullButton';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero">

                <div className="hero__text-box">

                    <span className="hero__subtitle">
                        More than 10M+ house avaiable for sell & rent
                    </span>

                    <div className="hero__title-wrapper">
                        <h1 className="heading-1 hero__title">
                            Find Your Next
                            Perfect Place
                        </h1>
                    </div>

                    <FullButton text='Explore More' />

                </div>

                <div className="hero__image-wrapper">
                    <div className="hero__glow"></div>
                    <img src={heroImage} alt="" className='hero__img' />
                </div>

            </div>
        </section>
    )
}

export default Hero