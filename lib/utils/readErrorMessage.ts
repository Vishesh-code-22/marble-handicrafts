// Pulls a readable message out of the route's error response

export async function readErrorMessage(res: Response) {
    const data = await res.json().catch(() => null);
    return typeof data?.error === "string"
        ? data.error
        : "Something went wrong. Please try again.";
}
