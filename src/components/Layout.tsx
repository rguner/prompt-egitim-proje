import React from 'react';
import { Plane, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const { t, i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'tr' : 'en';
        i18n.changeLanguage(newLang);
    };

    return (
        <div className="min-h-screen bg-primary text-slate-100 flex flex-col">
            <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-accent font-bold text-xl">
                        <Plane className="w-6 h-6" />
                        <span>{t('appTitle')}</span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <nav>
                            <ul className="flex gap-6 text-sm font-medium text-slate-300">
                                <Link to="/" className="hover:text-accent cursor-pointer transition-colors">{t('home')}</Link>
                                <Link to="/saved" className="hover:text-accent cursor-pointer transition-colors">{t('saved')}</Link>
                            </ul>
                        </nav>
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-1 text-sm bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-full transition-colors border border-slate-700"
                        >
                            <Globe className="w-4 h-4 text-accent" />
                            <span className="uppercase font-bold text-xs">{i18n.language}</span>
                        </button>
                    </div>
                </div>
            </header>
            <main className="flex-1 container mx-auto px-4 py-8">
                {children}
            </main>
            <footer className="border-t border-slate-800 bg-slate-900/50 py-6 text-center text-slate-500 text-sm">
                {t('builtWith')}
            </footer>
        </div>
    );
};

export default Layout;
