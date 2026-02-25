import React, { useState, useMemo, useCallback } from 'react';
import { StyleSheet, FlatList, View, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import FlightCard from '../components/FlightCard';
import SearchHeader from '../components/SearchHeader';
import { useSettings } from '@/contexts/SettingsContext';
import { useFlights } from '@/hooks/useFlights';

export default function Home() {
    const router = useRouter();
    const { theme, t } = useSettings();
    const isDark = theme === 'dark';

    // Все данные и методы теперь приходят из хука
    const { flights, removeFlight, addFlight, refreshFlights } = useFlights();
    const [searchQuery, setSearchQuery] = useState('');

    useFocusEffect(
        useCallback(() => {
            refreshFlights();
        }, [refreshFlights])
    );

    const filteredFlights = useMemo(() => {
        return flights.filter(flight =>
            flight.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
            flight.airline.toLowerCase().includes(searchQuery.toLowerCase()) ||
            flight.origin.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery, flights]);

    const confirmDelete = (id: string) => {
        Alert.alert(t('deleteTitle'), t('deleteConfirm'), [
            { text: t('cancel'), style: 'cancel' },
            { text: t('delete'), style: 'destructive', onPress: () => removeFlight(id) }
        ]);
    };

    const handleAdd = () => {
        addFlight({
            origin: 'MOW',
            destination: 'BER',
            airline: 'Lufthansa',
            price: '$250',
            time: '10:00 - 13:30'
        });
    };

    return (
        <View style={{ flex: 1 }}>
            <SafeAreaView
                style={[styles.container, { backgroundColor: isDark ? '#000' : '#F8F9FA' }]}
                edges={['top']}
            >
                <FlatList
                    data={filteredFlights}
                    ListHeaderComponent={<SearchHeader searchValue={searchQuery} onSearchChange={setSearchQuery} />}
                    renderItem={({ item }) => (
                        <View style={{ paddingHorizontal: 20 }}>
                            <FlightCard
                                item={item}
                                isDark={isDark}
                                onPress={(id: string) => router.push(`/details/${id}`)}
                                onLongPress={() => confirmDelete(item.id.toString())}
                            />
                        </View>
                    )}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                />
            </SafeAreaView>

            {/* Кнопка добавления для ТЗ */}
            <TouchableOpacity
                style={[styles.fab, { backgroundColor: '#007AFF' }]}
                onPress={handleAdd}
            >
                <Ionicons name="add" size={30} color="#FFF" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    listContent: { paddingBottom: 100 },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowOpacity: 0.3,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 }
    }
});