import './Hero.css'

function Hero({ stylePrompt, onPromptChange, onDecode, inputRef }) {

    function handleDecode() {
        console.log('Decode button clicked')

        if (stylePrompt.trim() === '') {
            alert('Please describe your style first.')
            return
        }
        alert(`Finding looks for: ${stylePrompt}`)
        onDecode()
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
                    ref={inputRef}
                    value={stylePrompt}
                    onChange={(event) => onPromptChange(event.target.value)}
                    aria-label="Describe your occasion, mood, or aesthetic"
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
