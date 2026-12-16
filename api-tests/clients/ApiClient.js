import axios from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT } from '../config/apiConfig.js';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: REQUEST_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    validateStatus: () => true,
});

export default apiClient;

