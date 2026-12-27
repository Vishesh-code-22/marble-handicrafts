import { getAdminId } from "@/lib/auth/requireAdmin";
import connectDB from "@/lib/mongodb";
import { errorResponse } from "@/lib/utils/response";
import { validateRequest } from "@/lib/utils/validateRequest";
import Product from "@/models/Product";
import { validateProduct } from "@/schemas/product.schema";

export async function POST(request: Request) {
    // Check auth
    if (!(await getAdminId())) return errorResponse("Unauthorized", 401);

    // validate request
    const result = await validateRequest(request);
    if (!result.success) {
        return result.response;
    }

    // check request body shape
    const validatedResult = validateProduct(result.data);
    if (!validatedResult.success) {
        return errorResponse("Validation failed", 400);
    }

    // add new product to db

    try {
        await connectDB();

        await Product.create(validatedResult.data);

        return Response.json(
            {
                ok: true,
            },
            { status: 201 },
        );
    } catch (error) {
        console.error("Failed to create product:", error);
        return errorResponse("Unable to save the product right now.", 500);
    }
}
