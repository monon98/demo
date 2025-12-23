/**
 * @file Browser extension communication utilities
 * @description Provides utilities for communicating with the MultiPost browser extension
 * through window message events
 */

// Simplified version for browser use without TypeScript

// UUID function polyfill
function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Simplified interfaces (not needed in JavaScript)

/**
 * Sends a request to the browser extension and waits for a response
 * @param {string} action - The action identifier for the extension to process
 * @param {any} data - Optional data to send with the request
 * @param {number} timeout - Timeout in milliseconds before the request fails
 * @returns {Promise<any>} Promise that resolves with the extension's response
 */
export async function sendRequest(action, data = undefined, timeout = 5000) {
  const traceId = uuidv4();

  return new Promise((resolve, reject) => {
    // Create message handler
    const messageHandler = (event) => {
      if (event.data.type === 'response' && event.data.action === action && event.data.traceId === traceId) {
        cleanup();
        resolve(event.data.data);
      }
    };

    // Create timeout handler
    let timeoutId;
    if (timeout > 0) {
      timeoutId = setTimeout(() => {
        cleanup();
        reject(new Error(`Request timeout after ${timeout}ms`));
      }, timeout);
    }

    // Cleanup function
    const cleanup = () => {
      window.removeEventListener('message', messageHandler);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };

    // Add event listener
    window.addEventListener('message', messageHandler);

    // Send the message
    window.postMessage(
      {
        type: 'request',
        traceId,
        action,
        data,
      },
      '*'
    );
  });
}

/**
 * Checks if the MultiPost extension service is running and accessible
 * @param {number} timeout - Timeout in milliseconds before the check fails
 * @returns {Promise<boolean>} True if the service is running, false otherwise
 */
export async function checkServiceStatus(timeout = 5000) {
  try {
    // Send request and wait for actual response
    await sendRequest('MULTIPOST_EXTENSION_CHECK_SERVICE_STATUS', undefined, timeout);
    return true;
  } catch (error) {
    console.error('Service check failed:', error);
    return false;
  }
}

export const funcPublish = async (data) => {
//   if (process && process.env && process.env.NODE_ENV === 'development') {
    console.log('funcPublish', data);
//   }
  sendRequest('MULTIPOST_EXTENSION_PUBLISH', data);
};

export const funcGetPlatformInfos = async () => {
  return sendRequest('MULTIPOST_EXTENSION_PLATFORMS');
};

export const funcGetPermission = async (timeout = 30000) => {
  return sendRequest('MULTIPOST_EXTENSION_REQUEST_TRUST_DOMAIN', undefined, timeout);
};

export const getPlatformInfos = async (type) => {
  const response = await funcGetPlatformInfos();
  if (!response) return [];
  const platforms = Array.isArray(response) ? response : ((response?.platforms ?? []));
  return platforms.filter((platform) => platform.type === type);
};

export const getAccountInfos = async () => {
  const response = await sendRequest('MULTIPOST_EXTENSION_GET_ACCOUNT_INFOS');
  return response.accountInfo;
};

export const linkExtensionClient = async (apiKey, timeout = 30000) => {
  return sendRequest(
    'MULTIPOST_EXTENSION_LINK_EXTENSION',
    { apiKey },
    timeout
  );
};

export const requestRefreshAccountInfo = async (isFocused = false) => {
  return sendRequest('MULTIPOST_EXTENSION_REFRESH_ACCOUNT_INFOS', { isFocused });
};

export default {
  sendRequest,
  checkServiceStatus,
  funcPublish,
  funcGetPlatformInfos,
  funcGetPermission,
  getPlatformInfos,
  getAccountInfos,
  linkExtensionClient,
  requestRefreshAccountInfo,
};
