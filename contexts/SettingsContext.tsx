import React, { createContext, useContext, useState } from 'react';

type Theme = 'light' | 'dark';
type Language = 'ru' | 'en';

interface SettingsContextType {
    theme: Theme;
    setTheme: (t: Theme) => void;
    lang: Language;
    setLang: (l: Language) => void;
    t: (key: string) => string;
}

const translations: any = {
    ru: {
        searchTitle: 'Поиск билетов',
        settings: 'Настройки',
        moreDetails: 'Детали...',
        from: 'Откуда',
        to: 'Куда',
        darkMode: 'Темная тема',
        language: 'Язык',
        back: 'Назад',
        flightDetails: 'Детали рейса',
        departure: 'ВЫЛЕТ',
        date: 'ДАТА',
        seat: 'МЕСТО',
        gate: 'ВЫХОД',
        book: 'Забронировать за',
        fromCity: 'Москва',
        toCity: 'Санкт-Петербург',
        deleteTitle: 'Удаление рейса',
        deleteConfirm: 'Вы действительно хотите удалить этот билет из системы?',
        editPrice: 'Изменение цены',
        delete: 'Удалить',
        cancel: 'Отмена',
        ok: 'ОК',
        editPriceTitle: 'Изменить цену',
        enterNewPrice: 'Укажите новую цену билета',
        success: 'Готово',
        flightUpdated: 'Информация обновлена в базе данных',
        edit: 'Редактировать',
    },
    en: {
        searchTitle: 'Search Flights',
        settings: 'Settings',
        moreDetails: 'Details...',
        from: 'From',
        to: 'To',
        darkMode: 'Dark Mode',
        language: 'Language',
        back: 'Back',
        flightDetails: 'Flight Details',
        departure: 'DEPARTURE',
        date: 'DATE',
        seat: 'SEAT',
        gate: 'GATE',
        book: 'Book for',
        fromCity: 'Moscow',
        toCity: 'St. Petersburg',
        deleteTitle: 'Delete Flight',
        delete: 'Delete',
        deleteConfirm: 'Are you sure you want to delete this ticket?',
        editPriceTitle: 'Edit Price',
        cancel: 'Cancel',
        ok: 'OK',
        enterNewPrice: 'Enter new ticket price',
        success: 'Success',
        flightUpdated: 'Information updated in database',
        edit: 'Edit',
    }
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>('light');
    const [lang, setLang] = useState<Language>('ru');

    const t = (key: string) => translations[lang][key] || key;

    return (
        <SettingsContext.Provider value={{ theme, setTheme, lang, setLang, t }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) throw new Error('useSettings must be used within SettingsProvider');
    return context;
};