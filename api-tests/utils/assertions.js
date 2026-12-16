import { expect } from '@playwright/test';
import { REQUEST_TIMEOUT } from '../config/apiConfig.js';

export function assertCommonResponse(response, startTime, expectedStatus) {
    const responseTime = performance.now() - startTime;

    expect(response.status).toBe(expectedStatus);
    expect(response.headers['content-type']).toBeDefined();
    expect(responseTime).toBeLessThan(REQUEST_TIMEOUT);
    expect(response.data).toBeDefined();
}

export function assertJsonResponse(response) {
    expect(response.headers['content-type']).toContain('application/json');
}

export function assertSchema(data, schema) {
    const { error } = schema.validate(data, {
        abortEarly: false,
    });

    expect(error, error?.message).toBeUndefined();
}

