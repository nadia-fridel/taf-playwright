import bookingService from '../services/BookingService.js';
import { validBooking } from '../config/bookingData.js';
import { createBookingResponseSchema } from '../schemas/bookingSchemas.js';
import {
    assertCommonResponse,
    assertJsonResponse,
    assertSchema,
} from '../utils/assertions.js';

export async function createBookingAndGetId() {
    const startTime = performance.now();
    const response = await bookingService.createBooking(validBooking);

    assertCommonResponse(response, startTime, 200);
    assertJsonResponse(response);
    assertSchema(response.data, createBookingResponseSchema);

    return response.data.bookingid;
}