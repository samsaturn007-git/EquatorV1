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
 * List of allowed IP addresses for your development server
 * Add all your network IPs here (home WiFi, office WiFi, hotspot, etc.)
 * To find your IP:
 * - macOS/Linux: Run `ipconfig getifaddr en0` or `ifconfig | grep "inet " | grep -v 127.0.0.1`
 * - Windows: Run `ipconfig` and look for IPv4 Address
 * 
 * The app will use the first IP in the list by default.
 */
export const ALLOWED_IPS = [
  '192.168.0.100',   // Current WiFi IP (Active)
  '192.168.0.101',   // Previous IP
  '192.168.56.136',  // Old IP
  // Add more IPs as needed, e.g.:
  // '192.168.1.100',  // Home WiFi
  // '10.0.0.50',      // Office WiFi
];

/**
 * Manually select which IP to use (index from ALLOWED_IPS array)
 * Set to null to use the first IP automatically
 * Example: 0 = first IP, 1 = second IP, etc.
 * 
 * Set to 'localhost' to use local development without network IP
 */
export const SELECTED_IP_INDEX: number | null = null;

// Uncomment this line to force localhost development (emulator only)
// export const USE_LOCALHOST = true;

/**
 * Get the active IP address
 */
export const LOCAL_NETWORK_IP = SELECTED_IP_INDEX !== null 
  ? ALLOWED_IPS[SELECTED_IP_INDEX] 
  : ALLOWED_IPS[0];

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
    // For real Android devices, use local network IP (same as iOS)
    // For Android emulator, use 10.0.2.2 as fallback if no IP is set
    if (LOCAL_NETWORK_IP) {
      return `http://${LOCAL_NETWORK_IP}:${SERVER_PORT}`;
    }
    // Fallback for Android emulator when no IP is configured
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
