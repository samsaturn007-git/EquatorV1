import {Platform} from 'react-native';

/**
 * Server Configuration
 * 
 * This configuration automatically handles different environments:
 * - Android Emulator: Uses 10.0.2.2 (localhost mapping)
 * - iOS Simulator: Uses localhost
 * - Real Devices: Uses the IP address you set below
 */

// ==========================================
// CONFIGURATION - UPDATE THIS AS NEEDED
// ==========================================

/**
 * Set this to your computer's local network IP address
 * To find your IP:
 * - macOS/Linux: Run `ifconfig | grep "inet " | grep -v 127.0.0.1`
 * - Windows: Run `ipconfig` and look for IPv4 Address
 * 
 * Leave empty to use localhost (only works for simulators)
 */
export const LOCAL_NETWORK_IP = '192.168.0.104';

/**
 * Server port
 */
export const SERVER_PORT = '3000';

/**
 * Production server URL (uncomment when deploying)
 */
// export const PRODUCTION_URL = 'https://reelzzz-server.com';

// ==========================================
// AUTO CONFIGURATION - DON'T MODIFY BELOW
// ==========================================

/**
 * Determines the base URL based on platform and environment
 */
export const getBaseURL = (): string => {
  // Uncomment this for production builds
  // if (__DEV__ === false) {
  //   return PRODUCTION_URL;
  // }

  if (Platform.OS === 'android') {
    // Android emulator uses 10.0.2.2 to access host machine's localhost
    return `http://10.0.2.2:${SERVER_PORT}`;
  }

  if (Platform.OS === 'ios') {
    // iOS Simulator can use localhost
    // Real iOS device needs local network IP
    if (LOCAL_NETWORK_IP) {
      return `http://${LOCAL_NETWORK_IP}:${SERVER_PORT}`;
    }
    return `http://localhost:${SERVER_PORT}`;
  }

  // Fallback for other platforms
  return `http://localhost:${SERVER_PORT}`;
};

export const BASE_URL = getBaseURL();

console.log(`🌐 Connecting to server at: ${BASE_URL}`);
