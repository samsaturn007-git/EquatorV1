import {BASE_URL as SERVER_BASE_URL} from '../config/serverConfig';

// BASE_URL is now automatically configured based on platform and environment
// To update your local network IP, run: node scripts/get-ip.js
// Or manually edit: src/config/serverConfig.ts

export const BASE_URL = SERVER_BASE_URL;
export const CHECK_USERNAME = `${BASE_URL}/oauth/check-username`;
export const REGISTER = `${BASE_URL}/oauth/register`;
export const LOGIN = `${BASE_URL}/oauth/login`;
export const REFRESH_TOKEN = `${BASE_URL}/oauth/refresh-token`;
export const UPLOAD = `${BASE_URL}/file/upload`;
export {GIPHY_API_KEY} from '../config/giphy';
