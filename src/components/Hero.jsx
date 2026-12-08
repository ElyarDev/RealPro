import React from 'react'

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero">

                <div className="hero__text-box">

                    <span className="hero__subtitle">
                        More than 10M+ house avaiable for sell & rent
                    </span>

                    <div className="hero__title-wrapper">
                        <h1 class="heading-1 hero__title">
                            Find Your Next
                            Perfect Place
                        </h1>
                    </div>

                    <button className="btn btn--full hero__btn">
                        Explore More
                    </button>

                </div>

                <div className="hero__image-wrapper">
                    <div class="hero__glow"></div>
                </div>

            </div>
        </section>
    )
}

export default Hero