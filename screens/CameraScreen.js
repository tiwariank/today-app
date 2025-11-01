import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Button, Alert, Text, TouchableOpacity } from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';

const CameraScreen = () => {
  const camera = useRef(null);
  const devices = useCameraDevices();
  const [cameraPosition, setCameraPosition] = useState('back'); // Default to back camera
  const [permissionGranted, setPermissionGranted] = useState(false);

  // Select camera based on position
  const device = cameraPosition === 'back' ? devices.back : devices.front;

  // Request camera permission on mount
  useEffect(() => {
    const checkPermission = async () => {
      const status = await Camera.getCameraPermissionStatus();
      if (status === 'authorized') {
        setPermissionGranted(true);
      } else {
        const newStatus = await Camera.requestCameraPermission();
        setPermissionGranted(newStatus === 'authorized');
      }
    };
    checkPermission();
  }, []);

  // Toggle between front and back cameras
  const toggleCamera = () => {
    setCameraPosition((prev) => (prev === 'back' ? 'front' : 'back'));
  };

  // Capture photo
  const takePhoto = async () => {
    if (camera.current) {
      try {
        const photo = await camera.current.takePhoto({ flash: 'off' });
        Alert.alert('Photo Captured', `Path: ${photo.path}`);
      } catch (error) {
        Alert.alert('Error', `Failed to take photo: ${error.message}`);
      }
    }
  };

  // Handle loading or permission denied states
  if (!device) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Loading camera...</Text>
      </View>
    );
  }

  if (!permissionGranted) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Camera permission denied</Text>
        <Button title="Request Permission" onPress={() => Camera.requestCameraPermission().then((status) => setPermissionGranted(status === 'authorized'))} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={camera}
        style={styles.camera}
        device={device}
        isActive={true}
        photo={true}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={takePhoto}>
          <Text style={styles.buttonText}>Take Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={toggleCamera}>
          <Text style={styles.buttonText}>Switch to {cameraPosition === 'back' ? 'Front' : 'Back'} Camera</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
});

export default CameraScreen;