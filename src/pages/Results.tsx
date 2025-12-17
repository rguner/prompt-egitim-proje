import { useLocation, Navigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ItineraryCard from '../components/ItineraryCard';
import type { TravelPlan } from '../services/llmService';
import { useTranslation } from 'react-i18next';

const Results = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const plans = location.state?.plan as TravelPlan[];

    if (!plans || plans.length === 0) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Link to="/" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-white">{t('suggestedItineraries')}</h1>
                    <p className="text-slate-400">{t('basedOnPreferences')}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-[600px]">
                {plans.map((plan) => (
                    <ItineraryCard key={plan.id} plan={plan} />
                ))}
            </div>
        </div>
    );
};

export default Results;
