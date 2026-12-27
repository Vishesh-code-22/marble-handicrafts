import { getAdminId } from "@/lib/auth/requireAdmin";
import { createUploadSignature } from "@/lib/cloudinary/server";
import { errorResponse } from "@/lib/utils/response";

export async function POST() {
    // Make sure that used is logged in
    if (!(await getAdminId())) return errorResponse("Unauthorized", 401);
    // Call createUploadSignature and return values as json
    try {
        const values = createUploadSignature();
        return Response.json(values);
    } catch (error) {
        console.error(error);
        return errorResponse("Something went wrong", 500);
    }
}
