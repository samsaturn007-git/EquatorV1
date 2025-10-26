#!/usr/bin/env node

/**
 * Automatic IP Address Detection Script
 * 
 * This script automatically detects your local network IP address
 * and updates the server configuration file.
 * 
 * Usage: node scripts/get-ip.js
 */

const os = require('os');
const fs = require('fs');
const path = require('path');

function getLocalIPAddress() {
  const interfaces = os.networkInterfaces();
  
  // Priority order for interface selection
  const priorities = ['en0', 'eth0', 'Wi-Fi', 'Ethernet'];
  
  // First, try priority interfaces
  for (const name of priorities) {
    if (interfaces[name]) {
      for (const iface of interfaces[name]) {
        // Skip internal (localhost) and non-IPv4 addresses
        if (iface.family === 'IPv4' && !iface.internal) {
          return iface.address;
        }
      }
    }
  }
  
  // Fallback: search all interfaces
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip internal (localhost) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  
  return null;
}

function updateServerConfig(ipAddress) {
  const configPath = path.join(__dirname, '../src/config/serverConfig.ts');
  
  if (!fs.existsSync(configPath)) {
    console.error('❌ Server config file not found at:', configPath);
    return false;
  }
  
  let content = fs.readFileSync(configPath, 'utf8');
  
  // Update the LOCAL_NETWORK_IP value
  const regex = /export const LOCAL_NETWORK_IP = ['"].*?['"]/;
  const newLine = `export const LOCAL_NETWORK_IP = '${ipAddress}'`;
  
  if (regex.test(content)) {
    content = content.replace(regex, newLine);
    fs.writeFileSync(configPath, content, 'utf8');
    return true;
  } else {
    console.error('❌ Could not find LOCAL_NETWORK_IP in config file');
    return false;
  }
}

// Main execution
console.log('🔍 Detecting local network IP address...\n');

const ipAddress = getLocalIPAddress();

if (ipAddress) {
  console.log('✅ Found IP Address:', ipAddress);
  
  if (updateServerConfig(ipAddress)) {
    console.log('✅ Updated server configuration successfully!');
    console.log(`\n📱 Your app will now connect to: http://${ipAddress}:3000`);
    console.log('\n💡 Make sure your backend server is running on this address.');
  }
} else {
  console.error('❌ Could not detect local network IP address');
  console.log('\n💡 Please manually set LOCAL_NETWORK_IP in src/config/serverConfig.ts');
}
