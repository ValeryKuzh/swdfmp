import React from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // Импортируем роутер
import { useSettings } from '@/contexts/SettingsContext';

interface Props {
    searchValue: string;
    onSearchChange: (text: string) => void;
}

const SearchHeader: React.FC<Props> = ({ searchValue, onSearchChange }) => {
    const { theme, t } = useSettings();
    const router = useRouter(); // Инициализируем роутер здесь
    const isDark = theme === 'dark';

    return (
        <View style={[
            styles.header,
            { backgroundColor: isDark ? '#1C1C1E' : '#fff' }
        ]}>
            {/* Горизонтальный контейнер для заголовка и кнопки */}
            <View style={styles.topRow}>
                <Text style={[styles.title, { color: isDark ? '#FFF' : '#000' }]}>
                    {t('searchTitle')}
                </Text>

                <TouchableOpacity
                    onPress={() => router.push('/settings')}
                    style={styles.settingsBtn}
                >
                    <Ionicons
                        name="settings-outline"
                        size={24}
                        color={isDark ? '#FFF' : '#000'}
                    />
                </TouchableOpacity>
            </View>

            <View style={[
                styles.searchBox,
                { backgroundColor: isDark ? '#2C2C2E' : '#F2F2F7' }
            ]}>
                <TextInput
                    style={[styles.input, { color: isDark ? '#FFF' : '#000' }]}
                    placeholder={t('from')}
                    placeholderTextColor="#999"
                />
                <View style={[styles.divider, { backgroundColor: isDark ? '#3A3A3C' : '#E5E5EA' }]} />
                <TextInput
                    style={[styles.input, { color: isDark ? '#FFF' : '#000' }]}
                    placeholder={t('to')}
                    placeholderTextColor="#999"
                    value={searchValue}
                    onChangeText={onSearchChange}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: { padding: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, marginBottom: 10 },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
    },
    title: { fontSize: 28, fontWeight: 'bold' },
    settingsBtn: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: 'rgba(150,150,150,0.1)'
    },
    searchBox: { borderRadius: 12, padding: 8 },
    input: { height: 45, paddingHorizontal: 12, fontSize: 16 },
    divider: { height: 1, marginHorizontal: 10 },
});

export default SearchHeader;