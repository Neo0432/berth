/**
 * Routes are the steps inside one panel, written as paths: 'remove', 'remove/success'.
 * A route matches itself and everything nested under it.
 */
export const matchesRoute = (current: string, route: string) => current === route || current.startsWith(`${route}/`);
