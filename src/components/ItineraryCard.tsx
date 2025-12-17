import React from 'react';
import { Clock, MapPin, Heart } from 'lucide-react';
import type { TravelPlan, ItineraryItem } from '../services/llmService';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

interface ItineraryCardProps {
    plan: TravelPlan;
    className?: string;
}

const ItineraryCard: React.FC<ItineraryCardProps> = ({ plan, className }) => {
    const { t } = useTranslation();
    const { savePlan, removePlan, isSaved } = useStore();
    const saved = isSaved(plan.id);

    const toggleSave = () => {
        if (saved) {
            removePlan(plan.id);
        } else {
            savePlan(plan);
        }
    };

    return (
        <div className={cn("bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden flex flex-col h-full", className)}>
            <div className="p-6 border-b border-slate-800 flex justify-between items-start bg-slate-800/30">
                <div>
                    <div className="flex items-center gap-2 text-accent mb-1">
                        <MapPin className="w-4 h-4" />
                        <span className="font-bold text-lg">{plan.destination}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {plan.duration} {t('days')}
                        </span>
                        {/* @ts-ignore */}
                        {plan.theme && (
                            <span className="px-2 py-0.5 rounded-full bg-slate-700 text-xs text-white">
                                {/* @ts-ignore */}
                                {plan.theme}
                            </span>
                        )}
                    </div>
                </div>
                <button
                    onClick={toggleSave}
                    className={cn(
                        "p-2 rounded-full transition-all",
                        saved
                            ? "bg-rose-500/20 text-rose-500 hover:bg-rose-500/30"
                            : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                    )}
                >
                    <Heart className={cn("w-5 h-5", saved && "fill-current")} />
                </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
                {plan.items.map((dayItem: ItineraryItem) => (
                    <div key={dayItem.day} className="relative pl-6 border-l border-slate-800 last:border-l-0">
                        <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-slate-900" />
                        <h4 className="text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">{t('day')} {dayItem.day}</h4>
                        <div className="space-y-6">
                            {dayItem.activities.map((activity, idx) => (
                                <div key={idx} className="bg-slate-800/50 rounded-xl overflow-hidden hover:bg-slate-800 transition-all group">
                                    <div className="h-32 w-full overflow-hidden relative">
                                        <img
                                            src={activity.imageUrl}
                                            alt={activity.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1">
                                            <span className="text-yellow-400 text-xs">★</span>
                                            <span className="text-white text-xs font-bold">{activity.rating}</span>
                                        </div>
                                        <div className="absolute top-2 left-2">
                                            <span className={cn(
                                                "text-[10px] uppercase font-bold px-2 py-1 rounded-md backdrop-blur-sm",
                                                activity.type === 'food' ? "bg-rose-500/80 text-white" :
                                                    activity.type === 'nature' ? "bg-emerald-500/80 text-white" :
                                                        activity.type === 'history' ? "bg-amber-500/80 text-white" :
                                                            "bg-slate-700/80 text-white"
                                            )}>
                                                {activity.type}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded">{activity.time}</span>
                                        </div>
                                        <h5 className="font-bold text-slate-100 mb-1">{activity.title}</h5>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                                            <MapPin className="w-3 h-3" />
                                            <span>{activity.locationName}</span>
                                        </div>
                                        <p className="text-xs text-slate-400 leading-relaxed mb-4">{activity.description}</p>

                                        <a
                                            href={activity.googleMapsUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-white transition-colors"
                                        >
                                            <MapPin className="w-3 h-3" />
                                            Google Maps -&gt;
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ItineraryCard;
