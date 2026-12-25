import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import * as SplashScreen from 'expo-splash-screen';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { AppDrawerContent } from '@/components/app-drawer-content';
import { secondaryNav } from '@/constants/navigation';
import { useColorScheme } from '@/hooks/use-color-scheme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={styles.root}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <AnimatedSplashOverlay />
        <Drawer drawerContent={(props) => <AppDrawerContent {...props} />}>
          {/* The bottom-navigation screens render their own header. */}
          <Drawer.Screen name="(tabs)" options={{ headerShown: false, title: 'Dashboard' }} />
          {secondaryNav.map((item) => (
            <Drawer.Screen key={item.name} name={item.name} options={{ title: item.title }} />
          ))}
        </Drawer>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
