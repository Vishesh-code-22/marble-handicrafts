import { getAdminId } from "@/lib/auth/requireAdmin";
import connectDB from "@/lib/mongodb";
import { errorResponse } from "@/lib/utils/response";
import { validateRequest } from "@/lib/utils/validateRequest";
import Product from "@/models/Product";
import { validateProduct } from "@/schemas/product.schema";
import mongoose from "mongoose";

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    // Check auth
    if (!(await getAdminId())) return errorResponse("Unauthorized", 401);

    // get id from params
    const { id } = await params;

    // validate id
    if (!id || !mongoose.isObjectIdOrHexString(id))
        return errorResponse("Invalid enquiry ID", 400);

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

    try {
        await connectDB();

        await Product.findByIdAndUpdate(
            id,
            { $set: validatedResult.data },
            { runValidators: true },
        );

        return Response.json({ ok: true }, { status: 201 });
    } catch (error) {
        console.error("Failed to edit product:", error);
        return errorResponse("Unable to edit the product right now.", 500);
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    // Check auth
    if (!(await getAdminId())) return errorResponse("Unauthorized", 401);
    // get id from params
    const { id } = await params;

    // validate id
    if (!id || !mongoose.isObjectIdOrHexString(id))
        return errorResponse("Invalid enquiry ID", 400);

    try {
        await connectDB();

        await Product.findByIdAndDelete(id);

        return Response.json({ ok: true }, { status: 201 });
    } catch (error) {
        console.error("Failed to delete the product:", error);
        return errorResponse("Unable to delete the product right now.", 500);
    }
}
