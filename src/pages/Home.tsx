import InputForm from '../components/InputForm';

import { useTranslation } from 'react-i18next';

const Home = () => {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8">
            <div className="text-center space-y-4 max-w-2xl px-4">
                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-accent to-emerald-400 bg-clip-text text-transparent pb-2">
                    {t('heroTitle')}
                </h1>
                <p className="text-lg text-slate-400">
                    {t('heroSubtitle')}
                </p>
            </div>

            <InputForm />
        </div>
    );
};

export default Home;
