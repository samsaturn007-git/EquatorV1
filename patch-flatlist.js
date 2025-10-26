/**
 * Patch for React Native 0.74 FlatList "property is not configurable" error
 * This should be imported at the top of index.js before any other imports
 */

// Polyfill to fix the property descriptor issue
const originalDefineProperty = Object.defineProperty;

Object.defineProperty = function(obj, prop, descriptor) {
  // Allow modifications even if property is not configurable
  try {
    return originalDefineProperty.call(this, obj, prop, descriptor);
  } catch (error) {
    if (error.message && error.message.includes('not configurable')) {
      // Try without throwing an error
      try {
        const existingDescriptor = Object.getOwnPropertyDescriptor(obj, prop);
        if (existingDescriptor && !existingDescriptor.configurable) {
          // If property exists and is not configurable, try to delete and redefine
          delete obj[prop];
          return originalDefineProperty.call(this, obj, prop, descriptor);
        }
      } catch (e) {
        // Silently fail
        console.warn('Could not redefine property:', prop);
      }
    }
    throw error;
  }
};

console.log('FlatList patch applied');
