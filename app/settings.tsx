import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSettings } from '@/contexts/SettingsContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Settings() {
    const { theme, setTheme, lang, setLang, t } = useSettings();
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const isDark = theme === 'dark';

    return (
        <View style={[styles.container, {
            backgroundColor: isDark ? '#000' : '#F8F9FA',
            paddingTop: insets.top + 10
        }]}>
            <View style={styles.content}>
                {/* Ряд с заголовком и кнопкой закрытия */}
                <View style={styles.headerRow}>
                    <Text style={[styles.pageTitle, { color: isDark ? '#FFF' : '#000' }]}>{t('settings')}</Text>
                    <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
                        <Ionicons name="close-circle" size={30} color={isDark ? '#3A3A3C' : '#CCC'} />
                    </TouchableOpacity>
                </View>

                <View style={[styles.section, { backgroundColor: isDark ? '#1C1C1E' : '#FFF' }]}>
                    <View style={styles.row}>
                        <Text style={[styles.text, { color: isDark ? '#FFF' : '#000' }]}>{t('darkMode')}</Text>
                        <Switch
                            value={isDark}
                            onValueChange={(val) => setTheme(val ? 'dark' : 'light')}
                            trackColor={{ false: '#CCCCCC', true: '#007AFF' }}
                            thumbColor={isDark ? '#FFF' : '#007AFF'}
                        />
                    </View>

                    <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#EEE' }]} />

                    <TouchableOpacity
                        style={styles.row}
                        onPress={() => setLang(lang === 'ru' ? 'en' : 'ru')}
                    >
                        <Text style={[styles.text, { color: isDark ? '#FFF' : '#000' }]}>{t('language')}</Text>
                        <View style={styles.langBadge}>
                            <Text style={styles.langValue}>{lang.toUpperCase()}</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    content: { padding: 20 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    pageTitle: { fontSize: 32, fontWeight: 'bold' },
    closeBtn: { padding: 5 },
    section: { borderRadius: 20, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
    text: { fontSize: 17, fontWeight: '500' },
    divider: { height: 1, marginLeft: 20 },
    langBadge: { backgroundColor: '#007AFF', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
    langValue: { color: '#FFF', fontWeight: 'bold', fontSize: 14 }
});