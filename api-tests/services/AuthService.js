import apiClient from '../clients/ApiClient.js';

class AuthService {
    async createToken(credentials) {
        return apiClient.post('/auth', credentials);
    }
}

export default new AuthService();
