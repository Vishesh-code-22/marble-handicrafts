import connectDB from "@/lib/mongodb";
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

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
    return typeof value === "string" && value.trim().length > 0;
}

function isCategory(value: unknown): value is CategoryType {
    return (
        typeof value === "string" &&
        CATEGORIES.some((validCategory) => validCategory === value)
    );
}

function errorResponse(message: string, status: number) {
    return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
    // This endpoint expects the JSON body sent by the enquiry form.
    if (!request.headers.get("content-type")?.includes("application/json")) {
        return errorResponse("Content-Type must be application/json.", 415);
    }

    // Invalid JSON cannot be used as an enquiry, so report it as a client error.
    let body: unknown;
    try {
        body = await request.json();
    } catch (error: unknown) {
        const message =
            error instanceof Error ? error.message : "Invalid JSON body";
        return errorResponse(message, 400);
    }

    // Check the whole request is an object before reading any of its fields.
    if (!isRecord(body)) {
        return errorResponse("Request body must be a JSON object.", 400);
    }

    const {
        productName,
        productSlug,
        category,
        size,
        customerName,
        customerPhone,
    } = body;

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
