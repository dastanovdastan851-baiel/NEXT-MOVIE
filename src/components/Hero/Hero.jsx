import { ArrowBigRightIcon, Play } from 'lucide-react'
import './Hero.css'

function Hero () {
    return <section id="hero">
        <div className="container">
            <div className="hero">
                <div className='hero-content'>
                    <h1>The Witcher</h1>
                    <p>Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny <br /> in a turbulent world where people often prove more wicked than beasts</p>
                    <img src="/public/hero-rating.svg" alt="ratings" />
                    <div className="hero-content-btns">
                        <button className='hero-content-btns-frist'>
                            <Play/>
                            Whatch Movie
                        </button>
                        <button className='hero-content-btns-second'>More Info <ArrowBigRightIcon/></button>
                    </div>
                </div>
                <img src="/public/hero-posters.png" alt="posters" 
                />
                <img src="/hero-logo.png" alt="logoMovie"  className='hero-logo'/>

            </div>
        </div>
    </section>
}

export default Hero