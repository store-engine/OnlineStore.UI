export function isTokenExpired(): boolean | undefined{
    const expiration = localStorage.getItem('expiration');
    if (expiration) {
        const expirationTime = Date.parse(expiration);
        const currentTime = new Date().getTime();
        return currentTime > expirationTime;
    }
    return true;
}