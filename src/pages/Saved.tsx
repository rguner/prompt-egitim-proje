import { Link } from 'react-router-dom';
import { ArrowLeft, HeartOff } from 'lucide-react';
import ItineraryCard from '../components/ItineraryCard';
import { useStore } from '../store/useStore';
import { useTranslation } from 'react-i18next';

const Saved = () => {
    const { t } = useTranslation();
    const { savedPlans } = useStore();

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Link to="/" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-white">{t('savedTrips')}</h1>
                    <p className="text-slate-400">{t('favoriteItineraries')}</p>
                </div>
            </div>

            {savedPlans.length === 0 ? (
                <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800">
                    <HeartOff className="w-16 h-16 mx-auto text-slate-600 mb-4" />
                    <h3 className="text-xl font-bold text-slate-300 mb-2">{t('noSavedTrips')}</h3>
                    <p className="text-slate-500 mb-6">{t('createPlan')}</p>
                    <Link to="/" className="px-6 py-3 bg-accent text-slate-900 font-bold rounded-lg hover:bg-sky-400 transition-colors">
                        {t('startPlanningBtn')}
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[600px]">
                    {savedPlans.map((plan) => (
                        <ItineraryCard key={plan.id} plan={plan} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Saved;
