import apiClient from '../clients/ApiClient.js';
import { getBasicAuthHeader } from '../config/authConfig.js';

class BookingService {
    async getAllBookings(params = {}) {
        return apiClient.get('/booking', { params });
    }

    async getBookingById(id) {
        return apiClient.get(`/booking/${id}`);
    }

    async createBooking(bookingData) {
        return apiClient.post('/booking', bookingData);
    }

    #getAuthorizationHeaders(authorization) {
            return authorization
            ? { Authorization: authorization }
            : {};
    }

    async updateBooking(id, bookingData, authorization = getBasicAuthHeader()) {
        const headers = this.#getAuthorizationHeaders(authorization);

        return apiClient.put(`/booking/${id}`, bookingData, { headers });
    }

    async partiallyUpdateBooking(id, bookingData, authorization = getBasicAuthHeader()) {
        const headers = this.#getAuthorizationHeaders(authorization);

        return apiClient.patch(`/booking/${id}`, bookingData, { headers });
    }

    async deleteBooking(id, authorization = getBasicAuthHeader()) {
        const headers = this.#getAuthorizationHeaders(authorization);

        return apiClient.delete(`/booking/${id}`, { headers });
    }
}

export default new BookingService();
