import React, { useState, useMemo } from 'react';
import { calculateDateDifference, DateDifference } from '../utils/DateMath';

const InfoCard: React.FC<{ title: string; value: string | number; colorClass: string }> = ({ title, value, colorClass }) => (
    <div className={`flex-1 p-4 rounded-lg shadow-md text-center ${colorClass}`}>
        <p className="text-sm uppercase text-white/80">{title}</p>
        <p className="text-2xl md:text-3xl font-bold text-white">{value}</p>
    </div>
);

const DateDifferenceCalculator: React.FC = () => {
    const today = new Date().toISOString().split('T')[0];
    const [startDate, setStartDate] = useState<string>(today);
    const [endDate, setEndDate] = useState<string>(today);
    const [includeEndDate, setIncludeEndDate] = useState<boolean>(false);
    const [showResults, setShowResults] = useState<boolean>(false);

    const result: DateDifference | null = useMemo(() => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        if (!startDate || !endDate) return null;
        return calculateDateDifference(start, end, includeEndDate);
    }, [startDate, endDate, includeEndDate]);

    const handleCalculate = () => {
        if(result !== null) {
            setShowResults(true);
        } else {
            setShowResults(false);
        }
    }

    return (
        <div id="calculator" className="max-w-4xl mx-auto mb-16 w-full">
            <div className="bg-gray-900/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-2xl border border-white/10">
                <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-2">Date Difference & Age Calculator</h1>
                <p className="text-center text-gray-300 mb-8">Calculate the duration between two dates instantly.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="start-date" className="block text-sm font-medium text-gray-200 mb-2">Start Date</label>
                        <input
                            type="date"
                            id="start-date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full bg-gray-800/60 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                        />
                    </div>
                    <div>
                        <label htmlFor="end-date" className="block text-sm font-medium text-gray-200 mb-2">End Date</label>
                        <input
                            type="date"
                            id="end-date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full bg-gray-800/60 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                     <div className="flex items-center">
                        <input
                            id="include-end-date"
                            type="checkbox"
                            checked={includeEndDate}
                            onChange={(e) => setIncludeEndDate(e.target.checked)}
                            className="h-5 w-5 rounded border-gray-500 bg-gray-700 text-purple-500 focus:ring-purple-600"
                        />
                        <label htmlFor="include-end-date" className="ml-3 text-sm text-gray-200">Include End Date</label>
                    </div>
                    <button
                        onClick={handleCalculate}
                        className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out"
                    >
                        Calculate Age
                    </button>
                </div>
                
                {showResults && result !== null && (
                     <div className="mt-8 pt-8 border-t border-white/10 animate-fade-in">
                        <h2 className="text-2xl font-semibold text-white text-center mb-6">Calculation Result</h2>
                        <div className="text-center bg-gray-800/50 p-6 rounded-xl mb-6">
                             <p className="text-base text-gray-300 mb-2">Total Difference</p>
                             <p className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400">
                                {result.years > 0 && `${result.years} ${result.years > 1 ? 'Years' : 'Year'}, `}
                                {result.months > 0 && `${result.months} ${result.months > 1 ? 'Months' : 'Month'}, `}
                                {`${result.days} ${result.days !== 1 ? 'Days' : 'Day'}`}
                             </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                           <InfoCard title="Total Days" value={result.totalDays.toLocaleString()} colorClass="bg-blue-500/30" />
                           <InfoCard title="Total Weeks" value={result.totalWeeks.toLocaleString()} colorClass="bg-green-500/30" />
                           <InfoCard title="Total Hours" value={result.totalHours.toLocaleString()} colorClass="bg-red-500/30" />
                        </div>
                    </div>
                )}

                {showResults && result === null && (
                    <div className="mt-8 text-center text-yellow-400 bg-yellow-900/30 p-4 rounded-lg">
                        Invalid date range. Please ensure the start date is not after the end date.
                    </div>
                )}
            </div>
        </div>
    );
};

export default DateDifferenceCalculator;
