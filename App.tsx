/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Button, Alert, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import React, { useEffect, useRef, useState } from 'react';
import BurgerBar from './components/BurgerBar';
import SideMenu from './components/SideMenu';
import HomeScreen from './screens/HomeScreen';
import AlarmsScreen from './screens/AlarmsScreen';
import SettingsScreen from './screens/SettingsScreen';
// import Navigation from './Navigation';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const camera = useRef<any>(null);
  const devices = useCameraDevices();
  // use any to avoid strict typing differences across vision-camera versions
  const device = (devices as any)?.back;
  const [permissionGranted, setPermissionGranted] = useState(false);

  // menu/navigation state
  const [menuOpen, setMenuOpen] = useState(false);
  const [route, setRoute] = useState('home'); // 'home' | 'alarms' | 'settings'

  const checkPermission = async () => {
    try {
      const status: any = await Camera.getCameraPermissionStatus();
      console.log('Camera permission status:', status);
      if (status === 'authorized') {
        setPermissionGranted(true);
        return;
      }
      const newStatus: any = await Camera.requestCameraPermission();
      setPermissionGranted(newStatus === 'authorized');
    } catch (e) {
      console.warn('Camera permission check failed', e);
    }
  };

  useEffect(() => {
    checkPermission();
  }, []);

  const takePhoto = async () => {
    if (camera.current) {
      try {
        const photo = await camera.current.takePhoto({ flash: 'off' });
        Alert.alert('Photo captured!', `Path: ${photo.path}`);
      } catch (error) {
        console.error('Failed to take photo:', error);
      }
    }
  };

  const handleSelectRoute = (r: string) => {
    setRoute(r);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        {/* fixed burger button */}
        <View style={styles.burgerWrap} pointerEvents="box-none">
          <BurgerBar onPress={() => setMenuOpen(true)} />
        </View>

        {/* Side menu */}
        <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} onSelect={handleSelectRoute} />

        {/* Main content area */}
        {/* <View style={styles.content}>
          {route === 'home' && (
            device && permissionGranted ? (
              <View style={styles.cameraContainer}>
                <Camera ref={camera} style={StyleSheet.absoluteFill} device={device} isActive={true} photo={true} />
                <View style={styles.cameraButton}>
                  <Button title="Take Photo" onPress={takePhoto} />
                </View>
              </View>
            ) : (
              <HomeScreen />
            )
          )}

          {route === 'alarms' && <AlarmsScreen />}
          {route === 'settings' && <SettingsScreen />}
        </View> */}
        {/* <Navigation /> */}
      </View>
    </SafeAreaProvider>
  );

  // return (
  //   <SafeAreaProvider>
  //     <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
  //     <AppContent />
  //   </SafeAreaProvider>
  // );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  burgerWrap: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 50,
  },
  content: {
    flex: 1,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
  },
});

export default App;
