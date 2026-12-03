import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [scanResult, setScanResult] = useState<BarcodeScanningResult | null>(null);
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to use the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{
          barcodeTypes: [
            "ean13",
            "ean8"
          ]
        }}
        onBarcodeScanned={
          (scanningResult: BarcodeScanningResult) => {
            setScanResult(scanningResult);
          }
        }
      />
      <View style={styles.barcodeTextContainer}>
        <Text style={styles.barcodeText}>Barcode: {scanResult === null ? "Not yet scanned" : scanResult.data}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  barcodeTextContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    width: '100%',
    justifyContent: "center",
    padding: 16,
  },
  barcodeText: {
    color: 'white',
    fontSize: 24,
  }
});
