import { getAdminId } from "@/lib/auth/requireAdmin";
import { errorResponse } from "@/lib/utils/response";
import { validateRequest } from "@/lib/utils/validateRequest";
import Enquiry from "@/models/Enquiry";
import mongoose from "mongoose";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> },
) {
    // this route should be auth protected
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

    // find the enquiry matching this id
    // update the onWhatsapp value
    const { onWhatsapp } = result.data;
    const enquiry = await Enquiry.findByIdAndUpdate(
        id,
        { onWhatsapp },
        { runValidators: true },
    );

    // if not found, send error
    if (!enquiry) {
        return errorResponse("Invalid enquiry ID", 404);
    }

    // return success
    return Response.json({ ok: true }, { status: 200 });
}
