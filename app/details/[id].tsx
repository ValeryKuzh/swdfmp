import React, { useState } from 'react';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Modal,
    TextInput,
    KeyboardAvoidingView,
    Platform,
    Pressable
} from 'react-native';
import { useSettings } from '@/contexts/SettingsContext';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFlights } from '@/hooks/useFlights';

export default function FlightDetails() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { theme, t } = useSettings();
    const { flights, removeFlight, editFlight, refreshFlights } = useFlights();

    const insets = useSafeAreaInsets();
    const isDark = theme === 'dark';

    // Состояния для модальных окон
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [deleteModalVisible, setDeleteModalVisible] = useState(false);
    const [priceInput, setPriceInput] = useState('');

    const flight = flights.find(f => f.id.toString() === id);

    const colors = {
        bg: isDark ? '#000' : '#F2F2F7',
        card: isDark ? '#1C1C1E' : '#FFF',
        text: isDark ? '#FFF' : '#1C1C1E',
        subText: '#8E8E93',
        accent: '#007AFF',
        danger: '#FF3B30',
        divider: isDark ? '#38383A' : '#E5E5EA',
        inputBg: isDark ? '#2C2C2E' : '#F2F2F7'
    };

    if (!flight) return null;

    // Логика сохранения новой цены
    const handleSavePrice = () => {
        if (!priceInput.trim()) return;

        const updatedData = {
            origin: flight.origin,
            destination: flight.destination,
            price: priceInput.includes('$') ? priceInput : `${priceInput}`,
            airline: flight.airline,
            time: flight.time
        };

        try {
            editFlight(id as string, updatedData);
            refreshFlights();
            setEditModalVisible(false);
        } catch (e) {
            console.error("Update failed", e);
        }
    };

    const handleDelete = () => {
        removeFlight(id as string);
        setDeleteModalVisible(false);
        router.replace('/');
    };

    return (
        <View style={{ flex: 1, backgroundColor: colors.bg }}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* КАСТОМНЫЙ ХЕДЕР */}
            <View style={[styles.customHeader, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
                    <Ionicons name="chevron-back" size={28} color={colors.accent} />
                </TouchableOpacity>

                <View style={styles.headerRightActions}>
                    <TouchableOpacity
                        onPress={() => {
                            setPriceInput(flight.price);
                            setEditModalVisible(true);
                        }}
                        style={styles.headerBtn}
                    >
                        <Ionicons name="pencil" size={22} color={colors.accent} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setDeleteModalVisible(true)}
                        style={[styles.headerBtn, { marginLeft: 15 }]}
                    >
                        <Ionicons name="trash" size={22} color={colors.danger} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <Text style={[styles.pageTitle, { color: colors.text }]}>
                    {t('flightDetails')}
                </Text>

                {/* БИЛЕТ */}
                <View style={[styles.ticket, { backgroundColor: colors.card }]}>
                    <View style={styles.padding}>
                        <Text style={styles.airlineLabel}>{flight.airline}</Text>
                        <View style={styles.route}>
                            <View>
                                <Text style={[styles.cityCode, { color: colors.text }]}>{flight.origin}</Text>
                                <Text style={styles.subText}>{t('fromCity')}</Text>
                            </View>
                            <Ionicons name="airplane" size={24} color={colors.accent} />
                            <View style={{ alignItems: 'flex-end' }}>
                                <Text style={[styles.cityCode, { color: colors.text }]}>{flight.destination}</Text>
                                <Text style={styles.subText}>{t('toCity')}</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.separatorContainer}>
                        <View style={[styles.semiCircle, { left: -10, backgroundColor: colors.bg }]} />
                        <View style={[styles.dashLine, { borderColor: colors.divider }]} />
                        <View style={[styles.semiCircle, { right: -10, backgroundColor: colors.bg }]} />
                    </View>

                    <View style={styles.padding}>
                        <View style={styles.infoGrid}>
                            <View>
                                <Text style={styles.infoLabel}>{t('date')}</Text>
                                <Text style={[styles.infoVal, { color: colors.text }]}>25 Oct</Text>
                            </View>
                            <View>
                                <Text style={styles.infoLabel}>{t('departure')}</Text>
                                <Text style={[styles.infoVal, { color: colors.text }]}>{flight.time.split(' - ')[0]}</Text>
                            </View>
                        </View>

                        <View style={[styles.barcodeWrapper, { backgroundColor: isDark ? '#2C2C2E' : '#F9F9F9' }]}>
                            <Ionicons name="barcode-outline" size={60} color={colors.text} />
                            <Text style={[styles.barcodeText, { color: colors.subText }]}>FLIGHT-{id}-BOARDING</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity activeOpacity={0.8} style={[styles.buyBtn, { backgroundColor: colors.accent }]}>
                    <Text style={styles.buyBtnText}>{t('book')} {flight.price}</Text>
                </TouchableOpacity>
            </ScrollView>

            <Modal
                animationType="fade"
                transparent={true}
                visible={editModalVisible}
                onRequestClose={() => setEditModalVisible(false)}
            >
                <Pressable style={styles.modalOverlay} onPress={() => setEditModalVisible(false)}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                        style={{ width: '100%', alignItems: 'center' }}
                    >
                        <Pressable style={[styles.modalContent, { backgroundColor: colors.card }]} onPress={e => e.stopPropagation()}>
                            <Text style={[styles.modalTitle, { color: colors.text }]}>{t('editPriceTitle')}</Text>
                            <TextInput
                                style={[styles.input, { backgroundColor: colors.inputBg, color: colors.text }]}
                                value={priceInput}
                                onChangeText={setPriceInput}
                                keyboardType="numeric"
                                autoFocus
                                selectTextOnFocus
                            />
                            <View style={styles.modalButtons}>
                                <TouchableOpacity style={styles.flex1} onPress={() => setEditModalVisible(false)}>
                                    <Text style={{ color: colors.accent, fontWeight: '600' }}>{t('cancel')}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.btnConfirm, { backgroundColor: colors.accent }]} onPress={handleSavePrice}>
                                    <Text style={styles.btnConfirmText}>{t('ok')}</Text>
                                </TouchableOpacity>
                            </View>
                        </Pressable>
                    </KeyboardAvoidingView>
                </Pressable>
            </Modal>

            <Modal
                animationType="fade"
                transparent={true}
                visible={deleteModalVisible}
                onRequestClose={() => setDeleteModalVisible(false)}
            >
                <Pressable style={styles.modalOverlay} onPress={() => setDeleteModalVisible(false)}>
                    <View style={[styles.modalContent, { backgroundColor: colors.card, alignItems: 'center' }]}>
                        <View style={styles.dangerIconBg}>
                            <Ionicons name="trash" size={30} color={colors.danger} />
                        </View>
                        <Text style={[styles.modalTitle, { color: colors.text, marginTop: 15 }]}>{t('deleteTitle')}</Text>
                        <Text style={[styles.modalSubTitle, { color: colors.subText }]}>{t('deleteConfirm')}</Text>

                        <TouchableOpacity
                            style={[styles.fullWidthBtn, { backgroundColor: colors.danger, marginTop: 25 }]}
                            onPress={handleDelete}
                        >
                            <Text style={styles.btnConfirmText}>{t('delete')}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setDeleteModalVisible(false)} style={{ marginTop: 15 }}>
                            <Text style={{ color: colors.subText, fontWeight: '600' }}>{t('cancel')}</Text>
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    customHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15, paddingBottom: 10, zIndex: 10 },
    headerBtn: { padding: 8 },
    headerRightActions: { flexDirection: 'row', alignItems: 'center' },
    container: { paddingHorizontal: 20, paddingBottom: 40, paddingTop: 10 },
    pageTitle: { fontSize: 32, fontWeight: '800', marginBottom: 25 },
    ticket: { borderRadius: 28, overflow: 'hidden', elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
    padding: { padding: 24 },
    airlineLabel: { color: '#007AFF', fontWeight: 'bold', fontSize: 16, marginBottom: 15, textTransform: 'uppercase', letterSpacing: 1 },
    route: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cityCode: { fontSize: 32, fontWeight: '800' },
    subText: { color: '#8E8E93', fontSize: 14 },
    separatorContainer: { height: 20, flexDirection: 'row', alignItems: 'center', position: 'relative' },
    semiCircle: { width: 20, height: 20, borderRadius: 10, position: 'absolute' },
    dashLine: { flex: 1, borderStyle: 'dashed', borderWidth: 1, height: 1, marginHorizontal: 25 },
    infoGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
    infoLabel: { color: '#8E8E93', fontSize: 12, fontWeight: 'bold', marginBottom: 4, textTransform: 'uppercase' },
    infoVal: { fontSize: 18, fontWeight: 'bold' },
    barcodeWrapper: { marginTop: 20, padding: 15, borderRadius: 16, alignItems: 'center' },
    barcodeText: { fontSize: 10, marginTop: 5, letterSpacing: 2 },
    buyBtn: { padding: 20, borderRadius: 20, marginTop: 30, alignItems: 'center' },
    buyBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },

    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center', padding: 25 },
    modalContent: { width: '100%', borderRadius: 24, padding: 24, elevation: 20 },
    modalTitle: { fontSize: 20, fontWeight: '800', textAlign: 'center' },
    modalSubTitle: { fontSize: 16, textAlign: 'center', marginTop: 8, lineHeight: 22 },
    input: { height: 55, borderRadius: 15, paddingHorizontal: 20, fontSize: 18, marginVertical: 20, textAlign: 'center', fontWeight: 'bold' },
    modalButtons: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    flex1: { flex: 1, alignItems: 'center' },
    btnConfirm: { flex: 2, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    btnConfirmText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
    fullWidthBtn: { width: '100%', height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    dangerIconBg: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255, 59, 48, 0.1)', justifyContent: 'center', alignItems: 'center' }
});