import connectDB from "@/lib/mongodb";
import Product, { CategoryType } from "@/models/Product";
import { NextResponse } from "next/server";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ slug: CategoryType }> },
) {
    const { slug } = await params;
    await connectDB();
    // call db, filter data, send data
    const products = await Product.find({ category: slug });
    if (products.length === 0) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(products);
}
