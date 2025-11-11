import React, { useState, PropsWithChildren } from 'react';

type ModalType = 'About' | 'Contact' | 'Guide' | 'Privacy' | 'Terms' | 'DMCA';

const Modal: React.FC<{ title: string; onClose: () => void; children: React.ReactNode }> = ({ title, onClose, children }) => {
    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-800 border border-white/20 text-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-gray-800/80 backdrop-blur-sm p-5 flex justify-between items-center border-b border-white/10">
                    <h2 className="text-2xl font-bold">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl">&times;</button>
                </div>
                <div className="p-6 text-gray-300 space-y-4">
                    {children}
                </div>
            </div>
        </div>
    );
};

const ThemeLayout: React.FC<PropsWithChildren<{}>> = ({ children }) => {
    const [activeModal, setActiveModal] = useState<ModalType | null>(null);

    const getModalContent = (modal: ModalType) => {
        switch (modal) {
            case 'About': return <p>This Date Difference Calculator is a modern web application built with React and Tailwind CSS. It provides a fast, reliable, and user-friendly way to compute the duration between two dates. All calculations are performed instantly in your browser using pure JavaScript.</p>;
            case 'Contact': return <p>For inquiries, please reach out to <a href="mailto:hsini.web@gmail.com" className="text-purple-400 hover:underline">hsini.web@gmail.com</a> or visit our website at <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">doodax.com</a>.</p>;
            case 'Guide': return <>
                <h3 className="font-semibold text-lg text-white">How to Use the Calculator</h3>
                <ol className="list-decimal list-inside space-y-2">
                    <li><strong>Select Start Date:</strong> Click on the 'Start Date' field and choose a date from the calendar.</li>
                    <li><strong>Select End Date:</strong> Do the same for the 'End Date' field.</li>
                    <li><strong>Include End Date (Optional):</strong> Check this box if you want the duration to include the end date itself (adds one full day to the total).</li>
                    <li><strong>Calculate:</strong> Press the 'Calculate Age' button to see the results.</li>
                </ol>
            </>;
            case 'Privacy': return <p>Your privacy is important to us. This application is entirely client-side. No date information or any other data is ever sent to our servers. All calculations happen directly in your browser.</p>;
            case 'Terms': return <p>This tool is provided free of charge for personal and commercial use. While we strive for accuracy, we are not liable for any errors in calculation. Please use at your own discretion.</p>;
            case 'DMCA': return <p>All content and code on this website are original. If you believe any content infringes on your copyright, please contact us at <a href="mailto:hsini.web@gmail.com" className="text-purple-400 hover:underline">hsini.web@gmail.com</a> with the necessary details.</p>;
        }
    };
    
    const navLinks: ModalType[] = ['About', 'Contact', 'Guide', 'Privacy', 'Terms', 'DMCA'];

    return (
        <div className="min-h-screen w-full bg-gray-900 text-white cosmic-background flex flex-col">
            <header className="py-4 px-6 md:px-8 border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-40">
                <nav className="container mx-auto flex justify-center items-center">
                    <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-x-6">
                        {navLinks.map(link => (
                            <li key={link}>
                                <button onClick={() => setActiveModal(link)} className="text-sm text-gray-300 hover:text-white transition-colors">
                                    {link === 'Privacy' ? 'Privacy Policy' : link === 'Terms' ? 'Terms of Service' : link}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>
            
            <main className="flex flex-col">{children}</main>

            <footer className="py-6 px-4 bg-black/30 border-t border-white/10 text-center">
                <div className="container mx-auto text-sm text-gray-400">
                    <p className="mb-2">
                        <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold text-[#FFD700] hover:underline">
                            Powered by HSINI MOHAMED
                        </a>
                    </p>
                    <p>
                        <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:underline">doodax.com</a>
                        <span className="mx-2">|</span>
                        <a href="mailto:hsini.web@gmail.com" className="hover:underline">hsini.web@gmail.com</a>
                    </p>
                </div>
            </footer>

            {activeModal && (
                <Modal title={activeModal} onClose={() => setActiveModal(null)}>
                    {getModalContent(activeModal)}
                </Modal>
            )}
        </div>
    );
};

export default ThemeLayout;
