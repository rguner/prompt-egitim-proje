import React from 'react';
import { MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface DestinationSelectProps {
    destination: string;
    setDestination: (dest: string) => void;
}

const DESTINATIONS = [
    { country: 'Turkey', cities: ['Istanbul', 'Cappadocia', 'Antalya', 'Izmir'] },
    { country: 'Italy', cities: ['Rome', 'Florence', 'Venice', 'Milan'] },
    { country: 'France', cities: ['Paris', 'Nice', 'Lyon', 'Marseille'] },
    { country: 'Japan', cities: ['Tokyo', 'Kyoto', 'Osaka', 'Hiroshima'] },
];

const DestinationSelect: React.FC<DestinationSelectProps> = ({ destination, setDestination }) => {
    const { t } = useTranslation();

    return (
        <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-300 mb-1 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" />
                {t('selectDestination')}
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                    onChange={(e) => setDestination(e.target.value)}
                    value={destination}
                >
                    <option value="" disabled>{t('selectCity')}</option>
                    {DESTINATIONS.map((group) => (
                        <optgroup key={group.country} label={t(`destinations.${group.country}`)}>
                            {group.cities.map((city) => (
                                <option key={city} value={city}>
                                    {city}, {group.country}
                                </option>
                            ))}
                        </optgroup>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default DestinationSelect;
