import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { registrations } from "@/data/registrations";

const schema = z.object({
  serialNumber: z.string().min(1, "シリアル番号は必須です"),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { errors: ["リクエストボディが不正です"] },
      { status: 400 }
    );
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { errors: result.error.issues.map((e) => e.message) },
      { status: 400 }
    );
  }

  const { serialNumber } = result.data;
  const registration = registrations.find(
    (r) => r.serialNumber === serialNumber
  );

  if (!registration) {
    return NextResponse.json({ found: false });
  }

  return NextResponse.json({
    found: true,
    registration: {
      serialNumber: registration.serialNumber,
      productName: registration.productName,
      productModel: registration.productModel,
      purchaseDate: registration.purchaseDate,
      warrantyEnd: registration.warrantyEnd,
      customerName: registration.customerName,
    },
  });
}
