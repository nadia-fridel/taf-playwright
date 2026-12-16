import { test, expect } from '@playwright/test';
import { createBookingAndGetId } from '../helpers/bookingTestHelper.js';
import bookingService from '../services/BookingService.js';
import { 
    validBooking,
    updatedBooking,
    postBooking,
} from '../config/bookingData.js';
import {
    bookingIdsSchema,
    bookingSchema,
    createBookingResponseSchema,
} from '../schemas/bookingSchemas.js';
import {
    assertCommonResponse,
    assertJsonResponse,
    assertSchema,
} from '../utils/assertions.js';

test('GET - should retrieve all booking IDs', async () => {
    const startTime = performance.now();
    const response = await bookingService.getAllBookings();

    assertCommonResponse(response, startTime, 200);
    assertJsonResponse(response);
    assertSchema(response.data, bookingIdsSchema);
});

test('GET - should find booking IDs using name filters', async () => {
    const bookingId = await createBookingAndGetId();

    const startTime = performance.now();
    const response = await bookingService.getAllBookings({
        firstname: validBooking.firstname,
        lastname: validBooking.lastname,
    });

    assertCommonResponse(response, startTime, 200);
    assertJsonResponse(response);
    expect(response.data).toContainEqual({ bookingid: bookingId });
    assertSchema(response.data, bookingIdsSchema);
});

test('POST - should create a booking successfully', async () => {
    const startTime = performance.now();
    const response = await bookingService.createBooking(postBooking);

    assertCommonResponse(response, startTime, 200);
    assertJsonResponse(response);
    expect(response.data.bookingid).toBeGreaterThan(0);
    expect(response.data.booking).toMatchObject(postBooking);
    assertSchema(response.data, createBookingResponseSchema);
});

test('PUT - should update a booking with Basic Auth', async () => {
    const bookingId = await createBookingAndGetId();

    const startTime = performance.now();
    const response = await bookingService.updateBooking(
        bookingId,
        updatedBooking
    );

    assertCommonResponse(response, startTime, 200);
    assertJsonResponse(response);
    expect(response.data).toMatchObject(updatedBooking);
    assertSchema(response.data, bookingSchema);
});

test('PUT - should reject an update without authentication', async () => {
    const bookingId = await createBookingAndGetId();

    const startTime = performance.now();
    const response = await bookingService.updateBooking(
        bookingId,
        updatedBooking,
        null
    );

    assertCommonResponse(response, startTime, 403);
});

test('PATCH - should partially update a booking with Basic Auth', async () => {
    const bookingId = await createBookingAndGetId();

    const partialUpdate = {
        firstname: 'Nadia Updated',
    };

    const startTime = performance.now();
    const response = await bookingService.partiallyUpdateBooking(
        bookingId,
        partialUpdate
    );

    assertCommonResponse(response, startTime, 200);
    assertJsonResponse(response);
    expect(response.data.firstname).toBe(partialUpdate.firstname);
    expect(response.data.lastname).toBe(validBooking.lastname);
    assertSchema(response.data, bookingSchema);
});

test('PATCH - should reject an update without authentication', async () => {
    const bookingId = await createBookingAndGetId();

    const startTime = performance.now();
    const response = await bookingService.partiallyUpdateBooking(
        bookingId,
        { firstname: 'Unauthorized Update' },
        null
    );

    assertCommonResponse(response, startTime, 403);
});

test('DELETE - should delete a booking with Basic Auth', async () => {
    const bookingId = await createBookingAndGetId();

    const startTime = performance.now();
    const response = await bookingService.deleteBooking(bookingId);

    assertCommonResponse(response, startTime, 201);
    expect(response.data).toBe('Created');

    const getStartTime = performance.now();
    const getResponse = await bookingService.getBookingById(bookingId);

    assertCommonResponse(getResponse, getStartTime, 404);
});

test('DELETE - should reject a deletion without authentication', async () => {
    const bookingId = await createBookingAndGetId();

    const startTime = performance.now();
    const response = await bookingService.deleteBooking(bookingId, null);

    assertCommonResponse(response, startTime, 403);
});