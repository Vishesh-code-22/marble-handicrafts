import { getAdminId } from "@/lib/auth/requireAdmin";
import connectDB from "@/lib/mongodb";
import { errorResponse } from "@/lib/utils/response";
import { validateRequest } from "@/lib/utils/validateRequest";
import { isNonEmptyString } from "@/lib/utils/validation";
import Enquiry from "@/models/Enquiry";
import Product, { CATEGORIES, type CategoryType } from "@/models/Product";

type EnquiryPayload = {
    productName: string;
    productSlug: string;
    category: CategoryType;
    size: string | null;
    customerName: string;
    customerPhone: string;
};

function isCategory(value: unknown): value is CategoryType {
    return (
        typeof value === "string" &&
        CATEGORIES.some((validCategory) => validCategory === value)
    );
}

export async function POST(request: Request) {
    if (!(await getAdminId())) return errorResponse("Unauthorized", 401);

    const result = await validateRequest(request);
    if (!result.success) {
        return result.response;
    }

    const {
        productName,
        productSlug,
        category,
        size,
        customerName,
        customerPhone,
    } = result.data;

    // All required text fields must be strings and cannot be blank.
    if (!isNonEmptyString(productName)) {
        return errorResponse("productName must be a non-empty string.", 400);
    }
    if (!isNonEmptyString(productSlug)) {
        return errorResponse("productSlug must be a non-empty string.", 400);
    }
    if (!isNonEmptyString(customerName)) {
        return errorResponse("customerName must be a non-empty string.", 400);
    }
    if (!isNonEmptyString(customerPhone)) {
        return errorResponse("customerPhone must be a non-empty string.", 400);
    }

    // Only the categories defined by the Product model are accepted.
    if (!isCategory(category)) {
        return errorResponse("category is not a valid product category.", 400);
    }

    // The form sends null when the customer does not choose a size.
    if (
        size !== null &&
        (typeof size !== "string" || size.trim().length === 0)
    ) {
        return errorResponse("size must be a non-empty string or null.", 400);
    }

    const payload: EnquiryPayload = {
        productName: productName.trim(),
        productSlug: productSlug.trim(),
        category,
        size: typeof size === "string" ? size.trim() : null,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
    };

    // Apply sensible limits and basic phone validation on the server as well as in the form.
    if (payload.productName.length > 200 || payload.productSlug.length > 200) {
        return errorResponse("Product name or slug is too long.", 400);
    }
    if (payload.customerName.length > 80) {
        return errorResponse(
            "Customer name must be 80 characters or fewer.",
            400,
        );
    }
    if (
        payload.customerPhone.length > 20 ||
        !/^[+()\d.\-\s]+$/.test(payload.customerPhone) ||
        payload.customerPhone.replace(/\D/g, "").length < 10
    ) {
        return errorResponse(
            "Please provide a valid customer phone number.",
            400,
        );
    }

    try {
        // Connect before looking up or saving MongoDB documents.
        await connectDB();

        // A valid-looking slug is not enough; the product must still exist.
        const product = await Product.findOne({ slug: payload.productSlug });
        if (!product) {
            return errorResponse("The requested product was not found.", 404);
        }

        // Use the database product as the source of truth for its name and category.
        if (
            payload.productName !== product.name ||
            payload.category !== product.category
        ) {
            return errorResponse(
                "Product name or category does not match the selected product.",
                400,
            );
        }

        // A selected size must be one of the sizes offered for this product.
        if (payload.size !== null && !product.sizes.includes(payload.size)) {
            return errorResponse(
                "The selected size is not available for this product.",
                400,
            );
        }

        // Save only validated fields; the model supplies onWhatsapp and timestamps.
        const enquiry = await Enquiry.create(payload);

        return Response.json(
            { ok: true, enquiryId: enquiry.id },
            { status: 201 },
        );
    } catch (error) {
        // Log the server-side failure for diagnosis without exposing database details.
        console.error("Failed to create enquiry:", error);
        return errorResponse("Unable to save the enquiry right now.", 500);
    }
}
