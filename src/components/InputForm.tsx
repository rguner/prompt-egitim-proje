import React, { useState } from 'react';
import { Calendar, Clock, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DestinationSelect from './DestinationSelect';
import TravelPreferences from './TravelPreferences';
import { generateItinerary, type TravelPreferences as TravelPrefsType } from '../services/llmService';
import { useTranslation } from 'react-i18next';

const InputForm = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState<TravelPrefsType>({
        destination: '',
        duration: 3,
        date: new Date().toISOString().split('T')[0],
        interests: {
            nature: false,
            history: false,
            food: false,
        },
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.destination) return;

        setLoading(true);
        setError(null);
        try {
            const plan = await generateItinerary(formData, i18n.language);
            navigate('/results', { state: { plan } });
        } catch (error: any) {
            console.error("Failed to generate itinerary", error);
            setError(error.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 md:p-8 space-y-8">
                <div className="text-center">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-accent to-emerald-400 bg-clip-text text-transparent">
                        {t('heroTitle')}
                    </h2>
                    <p className="text-slate-400 mt-2">{t('heroSubtitle')}</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <DestinationSelect
                        destination={formData.destination}
                        setDestination={(dest) => setFormData(prev => ({ ...prev, destination: dest }))}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-300 flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-accent" />
                                {t('startDate')}
                            </label>
                            <input
                                type="date"
                                min={new Date().toISOString().split('T')[0]}
                                value={formData.date}
                                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-accent outline-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-300 flex items-center gap-2">
                                <Clock className="w-4 h-4 text-accent" />
                                {t('duration')}
                            </label>
                            <input
                                type="number"
                                min={1}
                                max={14}
                                value={formData.duration}
                                onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-accent outline-none"
                            />
                        </div>
                    </div>

                    <TravelPreferences
                        interests={formData.interests}
                        setInterests={(interests) => setFormData(prev => ({ ...prev, interests }))}
                    />

                    <button
                        type="submit"
                        disabled={loading || !formData.destination}
                        className="w-full bg-accent hover:bg-sky-400 text-slate-900 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                {t('generating')}
                            </>
                        ) : (
                            t('generatePlan')
                        )}
                    </button>

                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex flex-col items-center gap-2">
                            <div className="font-bold">Generation Failed</div>
                            <div className="text-center opacity-90">{error}</div>
                            {error.includes("API Key") && (
                                <div className="text-xs text-slate-500 mt-1">
                                    Make sure VITE_GEMINI_API_KEY is set in .env file and restart the server.
                                </div>
                            )}
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default InputForm;
