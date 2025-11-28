import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const day = parseInt(searchParams.get("day") || "1");
    const month = parseInt(searchParams.get("month") || "12");

    const ephemeride = await prisma.calendrierEphemeride.findUnique({
      where: {
        day_month: {
          day,
          month,
        },
      },
    });

    if (!ephemeride) {
      return NextResponse.json(
        { error: "Éphéméride non trouvée" },
        { status: 404 }
      );
    }

    return NextResponse.json(ephemeride);
  } catch (error) {
    console.error("Erreur:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
