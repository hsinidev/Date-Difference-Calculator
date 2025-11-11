import React from 'react';
import ThemeLayout from './components/ThemeLayout';
import DateDifferenceCalculator from './components/DateDifferenceCalculator';
import SeoArticle from './utils/SeoArticle';

const App: React.FC = () => {
    return (
        <ThemeLayout>
            <div className="container mx-auto px-4 flex-grow flex flex-col items-center justify-center py-8 md:py-16">
                <DateDifferenceCalculator />
                <SeoArticle />
            </div>
        </ThemeLayout>
    );
};

export default App;
