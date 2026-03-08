import React from 'react';
import './index.css';
import Header from './components/Header';

const App: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 min-h-[500px]">
                    <h1 className="text-2xl font-semibold text-gray-900 mb-4">Dashboard Overview</h1>
                    <p className="text-gray-600">
                        Interactive dashboard to visualize the accessibility and condition of public infrastructure across Canadian regions.
                    </p>
                    {/* Placeholder for future components */}
                </div>
            </main>
        </div>
    );
};

export default App;