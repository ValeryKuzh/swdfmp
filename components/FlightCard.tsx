import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '@/contexts/SettingsContext';

export default function FlightCard({ item, isDark, onPress }: any) {
    const { t } = useSettings();
    const textColor = isDark ? '#FFF' : '#1C1C1E';
    const subTextColor = isDark ? '#8E8E93' : '#6E6E73';

    return (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: isDark ? '#1C1C1E' : '#FFF' }]}
            onPress={() => onPress(item.id)}
        >
            <View style={styles.topLine}>
                <Text style={[styles.airline, { color: '#007AFF' }]}>{item.airline}</Text>
                <Text style={[styles.date, { color: subTextColor }]}>{item.date}</Text>
            </View>

            <View style={styles.mainRow}>
                <View>
                    <Text style={[styles.cityCode, { color: textColor }]}>{item.origin}</Text>
                    <Text style={[styles.time, { color: textColor }]}>{item.time.split(' - ')[0]}</Text>
                </View>

                <View style={styles.flightPath}>
                    <View style={[styles.dot, { backgroundColor: '#007AFF' }]} />
                    <View style={[styles.line, { backgroundColor: isDark ? '#3A3A3C' : '#E5E5EA' }]} />
                    <Ionicons name="airplane" size={16} color="#007AFF" />
                    <View style={[styles.line, { backgroundColor: isDark ? '#3A3A3C' : '#E5E5EA' }]} />
                    <View style={[styles.dot, { borderColor: '#007AFF', borderWidth: 2 }]} />
                </View>

                <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[styles.cityCode, { color: textColor }]}>{item.destination}</Text>
                    <Text style={[styles.time, { color: textColor }]}>{item.time.split(' - ')[1]}</Text>
                </View>
            </View>

            <View style={[styles.footer, { borderTopColor: isDark ? '#2C2C2E' : '#F2F2F7' }]}>
                <Text style={[styles.price, { color: textColor }]}>{item.price}</Text>
                <Text style={styles.moreText}>{t('moreDetails') || 'Подробнее'}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: { padding: 16, borderRadius: 20, marginBottom: 12, elevation: 2 },
    topLine: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    airline: { fontWeight: '700', fontSize: 14 },
    date: { fontSize: 13 },
    mainRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    cityCode: { fontSize: 22, fontWeight: '800' },
    time: { fontSize: 15, marginTop: 2, fontWeight: '500' },
    flightPath: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15 },
    line: { flex: 1, height: 1, marginHorizontal: 5 },
    dot: { width: 6, height: 6, borderRadius: 3 },
    footer: { marginTop: 15, paddingTop: 12, borderTopWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    price: { fontSize: 17, fontWeight: 'bold' },
    moreText: { color: '#007AFF', fontSize: 14, fontWeight: '600' }
});