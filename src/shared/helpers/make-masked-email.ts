export const makeMaskedEmail = (email?: string | null) => email?.replace(/^(.).*(@)/, '$1•••$2');
