import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SettingsProvider, useSettings } from '@/contexts/SettingsContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { dbService } from '@/lib/db';

SplashScreen.preventAutoHideAsync();

function RootLayout() {
    const { theme, t } = useSettings();
    const isDark = theme === 'dark';
    const [isAppReady, setIsAppReady] = useState(false);
    useEffect(() => {
        dbService.init();
    }, []);

    useEffect(() => {
        async function prepare() {
            try {
            } catch (e) {
                console.warn(e);
            } finally {
                setIsAppReady(true);
            }
        }

        prepare();
    }, []);

    useEffect(() => {
        if (isAppReady) {
            SplashScreen.hideAsync();
        }
    }, [isAppReady]);

    if (!isAppReady) {
        return null;
    }
    return (
        <View style={{ flex: 1, backgroundColor: isDark ? '#000' : '#F8F9FA' }}>
            <StatusBar style={isDark ? 'light' : 'dark'} />
            <Stack screenOptions={{
                headerShadowVisible: false,
                contentStyle: { backgroundColor: isDark ? '#000' : '#F8F9FA' },
                headerStyle: { backgroundColor: isDark ? '#1C1C1E' : '#F8F9FA' },
                headerTintColor: '#007AFF', // Цвет кнопок назад
                headerTitleStyle: { color: isDark ? '#FFF' : '#000' },
                headerBackTitle: t('back') || 'Назад',
            }}>
                <Stack.Screen name="index" options={{ headerShown: false }} />

                {/* Для настроек убираем хедер совсем, так как мы рисуем свой Title внутри */}
                <Stack.Screen name="settings" options={{
                    presentation: 'modal',
                    headerShown: false
                }} />

                {/* Для деталей включаем прозрачный хедер, чтобы он не конфликтовал с билетом */}
                <Stack.Screen name="details/[id]" options={{
                    headerTitle: '', // Убираем текст, оставляем только кнопку назад
                    headerTransparent: true,
                }} />
            </Stack>
        </View>
    );
}

export default function Layout() {
    return (
        <SettingsProvider>
            <SafeAreaProvider>
                <RootLayout />
            </SafeAreaProvider>
        </SettingsProvider>
    );
}