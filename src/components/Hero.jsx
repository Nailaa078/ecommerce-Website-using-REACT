import hero from '../assets/hero-imag.webp'
import "./Hero.css"
import Button from './Button';
function Hero() {
    return (
        <div className="hero-container">
            <section className="hero-left">
                <h1>
                    Your vinyl & collectibles destination.
                    <br />
                    Visit our LA stores or order worldwide.
                </h1>
                <div className="hero-buttons">
                    <Button text="SHOP RECORDS" variant="primary" />
                    <Button text="SELL MY COLLECTION" variant="secondary" >
                        <small className='phone'> 213-676-2645</small>
                    </Button>
                </div>
            </section>
            <section className="hero-right">
                <img src={hero} alt="hero image" />
            </section>
        </div>
    )
}
export default Hero