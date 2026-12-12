import { test, expect } from '@playwright/test';
import authService from '../services/AuthService.js';
import { authResponseSchema } from '../schemas/authSchemas.js';
import {
    assertCommonResponse,
    assertJsonResponse,
    assertSchema,
} from '../utils/assertions.js';
import { getAuthCredentials } from '../config/authConfig.js';

test('POST - should generate an authentication token', async () => {
    const credentials = getAuthCredentials();
    
    const startTime = performance.now();
    const response = await authService.createToken(credentials);

    assertCommonResponse(response, startTime, 200);
    assertJsonResponse(response);
    expect(response.data.token).toBeTruthy();
    assertSchema(response.data, authResponseSchema);
});
