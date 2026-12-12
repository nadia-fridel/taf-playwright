export function getAuthCredentials() {
    return {
        username: process.env.API_USERNAME || 'admin',
        password: process.env.API_PASSWORD || 'password123',
    };
}

export function getBasicAuthHeader() {
    const { username, password } = getAuthCredentials();

    const credentials = Buffer
        .from(`${username}:${password}`)
        .toString('base64');

    return `Basic ${credentials}`;
}
