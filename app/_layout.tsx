import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Pressable, Text } from 'react-native';
import 'react-native-reanimated';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

function HeaderBackButton() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const color = Colors[colorScheme].text;
  return (
    <Pressable onPress={() => router.back()} style={{ marginLeft: 16, paddingVertical: 8, paddingRight: 8, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <FontAwesome name="chevron-left" size={18} color={color} />
      <Text style={{ fontSize: 17, color }}>Back</Text>
    </Pressable>
  );
}

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerBackTitle: 'Back',
          headerBackTitleVisible: true,
          headerLeft: () => <HeaderBackButton />,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Accueil', headerLeft: () => null }} />
        <Stack.Screen name="liste-creteil" options={{ title: 'Liste Créteil' }} />
        <Stack.Screen name="lycees-prives" options={{ title: 'Lycées privés' }} />
        <Stack.Screen name="statistiques-types" options={{ title: 'Statistiques par type' }} />
        <Stack.Screen name="contacts-versailles" options={{ title: 'Contacts Versailles' }} />
        <Stack.Screen name="stats-academies" options={{ title: 'Stats académies' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', headerLeft: () => null }} />
      </Stack>
    </ThemeProvider>
  );
}
