import './Hero.css'
import { useState } from 'react'


function Hero(){
    const [stylePrompt, setStylePrompt] = useState('')

    function handleDecode() {
        console.log('Decode button clicked')

        if (stylePrompt.trim() === '') {
            alert('Please describe your style first.')
            return
        }
        alert(`Finding looks for: ${stylePrompt}`)
    }
    
    return (
        <section className="hero">
            <p className="hero-label">YOUR PERSONAL STYLE, DECODED</p>
            
            <h1>How can we dress you today?</h1>

            <p className="hero-description">
                Your next favorite look starts here.
            </p>

            <div className="hero-search">
                <input
                    type="text"
                    value={stylePrompt}
                    onChange={(event) => setStylePrompt(event.target.value)}
                    placeholder="Describe your occasion, mood, or aesthetic..."
                />
                <button type="button" onClick={handleDecode}>
                    DECODE MY STYLE
                    </button>
            </div>
            <p>You typed: {stylePrompt}</p>
        </section>
    )
}

export default Hero
