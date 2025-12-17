import React from 'react';
import { Leaf, Landmark, Utensils } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

interface TravelPreferencesProps {
    interests: {
        nature: boolean;
        history: boolean;
        food: boolean;
    };
    setInterests: (interests: { nature: boolean; history: boolean; food: boolean }) => void;
}

const TravelPreferences: React.FC<TravelPreferencesProps> = ({ interests, setInterests }) => {
    const { t } = useTranslation();

    const toggleInterest = (key: keyof typeof interests) => {
        setInterests({ ...interests, [key]: !interests[key] });
    };

    return (
        <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-300 mb-3">{t('travelInterests')}</label>
            <div className="grid grid-cols-3 gap-3">
                <button
                    type="button"
                    onClick={() => toggleInterest('nature')}
                    className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200",
                        interests.nature
                            ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                            : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700"
                    )}
                >
                    <Leaf className="w-6 h-6 mb-2" />
                    <span className="text-sm font-medium">{t('nature')}</span>
                </button>

                <button
                    type="button"
                    onClick={() => toggleInterest('history')}
                    className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200",
                        interests.history
                            ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                            : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700"
                    )}
                >
                    <Landmark className="w-6 h-6 mb-2" />
                    <span className="text-sm font-medium">{t('history')}</span>
                </button>

                <button
                    type="button"
                    onClick={() => toggleInterest('food')}
                    className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200",
                        interests.food
                            ? "bg-rose-500/20 border-rose-500/50 text-rose-300"
                            : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700"
                    )}
                >
                    <Utensils className="w-6 h-6 mb-2" />
                    <span className="text-sm font-medium">{t('food')}</span>
                </button>
            </div>
        </div>
    );
};

export default TravelPreferences;
