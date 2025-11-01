import axios from 'axios';
import {BASE_URL} from '../redux/API';

/**
 * Check if the server is reachable
 * @returns Promise<boolean> - true if server is reachable, false otherwise
 */
export const checkServerConnection = async (): Promise<boolean> => {
  try {
    console.log('🔍 Checking server connection at:', BASE_URL);
    const response = await axios.get(`${BASE_URL}/health`, {
      timeout: 5000, // 5 second timeout
    });
    console.log('✅ Server is reachable');
    return true;
  } catch (error: any) {
    console.error('❌ Server connection failed:', {
      message: error.message,
      code: error.code,
      url: BASE_URL,
    });
    return false;
  }
};

/**
 * Get detailed network diagnostics
 */
export const getNetworkDiagnostics = async () => {
  const diagnostics = {
    serverUrl: BASE_URL,
    timestamp: new Date().toISOString(),
    canReachServer: false,
    error: null as string | null,
  };

  try {
    const response = await axios.get(`${BASE_URL}/health`, {
      timeout: 5000,
    });
    diagnostics.canReachServer = true;
  } catch (error: any) {
    diagnostics.error = error.code || error.message;
  }

  return diagnostics;
};
