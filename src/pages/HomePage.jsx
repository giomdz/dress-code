import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import FeaturedLooks from '../components/FeaturedLooks.jsx'
import StyleResults from '../components/StyleResults.jsx';

import { useState } from 'react';


function HomePage() {
    const [showResults, setShowResults] = useState(false);

    function handleShowResults() {
        setShowResults(true);
    }
    
    return (
        <main>
            <Navbar />
            <Hero onDecode={handleShowResults} />
            <FeaturedLooks />
            {showResults && <StyleResults />}
        </main>
    )
}

export default HomePage