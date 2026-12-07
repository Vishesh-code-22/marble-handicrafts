export function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isNonEmptyString(value: unknown): value is string {
    return typeof value === "string" && value.trim().length > 0;
}

export function isValidEmail(email: string): boolean {
    if (typeof email !== "string") return false;

    const value = email.trim();

    // Length limits per RFC 5321
    if (value.length === 0 || value.length > 254) return false;

    const pattern =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

    if (!pattern.test(value)) return false;

    const [local] = value.split("@");

    // Local part: max 64 chars, no leading/trailing/consecutive dots
    if (local.length > 64) return false;
    if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
        return false;
    }

    return true;
}
