import { errorResponse } from "./response";
import { isRecord } from "./validation";

type ValidationResult =
    | { success: true; data: Record<string, unknown> }
    | { success: false; response: Response };

export async function validateRequest(
    request: Request,
): Promise<ValidationResult> {
    if (!request.headers.get("content-type")?.includes("application/json")) {
        return {
            success: false,
            response: errorResponse(
                "Content-Type must be application/json.",
                415,
            ),
        };
    }

    let body: unknown;

    try {
        body = await request.json();
    } catch {
        return {
            success: false,
            response: errorResponse("Invalid JSON body.", 400),
        };
    }

    if (!isRecord(body)) {
        return {
            success: false,
            response: errorResponse("Request body must be a JSON object.", 400),
        };
    }

    return { success: true, data: body };
}
