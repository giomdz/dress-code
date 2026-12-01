import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import FeaturedLooks from '../components/FeaturedLooks.jsx'
import ShopByOccasion from '../components/ShopByOccasion.jsx'
import StyleResults from '../components/StyleResults.jsx';

import { useRef, useState } from 'react';

function HomePage() {
    const [showResults, setShowResults] = useState(false);
    const [stylePrompt, setStylePrompt] = useState('');
    const heroInputRef = useRef(null);

    function handleShowResults() {
        setShowResults(true);
    }

    function handleOccasionSelect(prompt) {
        setStylePrompt(prompt);

        const heroInput = heroInputRef.current;
        if (heroInput) {
            heroInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            heroInput.focus({ preventScroll: true });
        }
    }
    
    return (
        <main>
            <Navbar />
            <Hero
                stylePrompt={stylePrompt}
                onPromptChange={setStylePrompt}
                onDecode={handleShowResults}
                inputRef={heroInputRef}
            />
            <FeaturedLooks />
            <ShopByOccasion onSelectPrompt={handleOccasionSelect} />
            {showResults && <StyleResults />}
        </main>
    )
}

export default HomePage