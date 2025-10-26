# Server Configuration Guide

This project automatically handles different server configurations for local development and production.

## 🚀 Quick Start

### Automatic IP Detection (Recommended)

Simply run this command whenever your network changes:

```bash
npm run get-ip
```

or

```bash
yarn get-ip
```

This will automatically detect your local network IP and update the configuration.

## 🔧 How It Works

### For Different Platforms:

- **Android Emulator**: Uses `http://10.0.2.2:3000` (automatically maps to host's localhost)
- **iOS Simulator**: Uses `http://localhost:3000` or your local network IP
- **Real Devices** (iOS/Android): Uses your local network IP address

### Configuration File

The main configuration is in `src/config/serverConfig.ts`:

```typescript
export const LOCAL_NETWORK_IP = '192.168.0.104'; // Auto-detected
export const SERVER_PORT = '3000';
```

## 📱 Testing on Different Devices

### iOS Simulator
- Works with localhost automatically
- No special configuration needed

### Android Emulator
- Works automatically with `10.0.2.2`
- No special configuration needed

### Real iOS Device
1. Ensure your device and Mac are on the same WiFi network
2. Run `npm run get-ip` to detect your IP
3. Rebuild the app

### Real Android Device
1. Ensure your device and computer are on the same WiFi network
2. For Android emulator, it will use `10.0.2.2` automatically
3. For real device connected via USB with reverse proxy:
   ```bash
   adb reverse tcp:3000 tcp:3000
   ```

## 🌐 Production Deployment

When ready for production:

1. Edit `src/config/serverConfig.ts`
2. Uncomment and set your production URL:
   ```typescript
   export const PRODUCTION_URL = 'https://your-production-server.com';
   ```
3. Uncomment the production check in `getBaseURL()`:
   ```typescript
   if (__DEV__ === false) {
     return PRODUCTION_URL;
   }
   ```

## 🔍 Manual IP Configuration

If automatic detection doesn't work:

1. Find your IP address:
   - **macOS/Linux**: `ifconfig | grep "inet " | grep -v 127.0.0.1`
   - **Windows**: `ipconfig`

2. Update `src/config/serverConfig.ts`:
   ```typescript
   export const LOCAL_NETWORK_IP = 'YOUR_IP_HERE';
   ```

## 🐛 Troubleshooting

### "Connection Timeout" Error
1. Check if backend server is running: `curl http://localhost:3000`
2. Verify your IP with: `npm run get-ip`
3. Make sure firewall allows connections on port 3000

### "Network Error" 
1. Ensure device and computer are on same WiFi network
2. Check if server is accessible: `curl http://YOUR_IP:3000`
3. Restart the Metro bundler

### IP Address Changed
- Run `npm run get-ip` whenever you:
  - Connect to a different WiFi network
  - Restart your router
  - Change network settings

## 📝 Files Modified

- `src/config/serverConfig.ts` - Main configuration
- `src/redux/API.tsx` - Uses BASE_URL from config
- `scripts/get-ip.js` - Auto-detection script
- `package.json` - Added `get-ip` script

## 💡 Tips

- The current server URL is logged in the console when the app starts
- Look for: `🌐 Connecting to server at: http://...`
- Run `npm run get-ip` as part of your daily workflow
