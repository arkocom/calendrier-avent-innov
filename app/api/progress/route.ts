import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const year = 2025;
    const month = 12;

    // Récupérer la progression
    const progress = await prisma.calendrierProgress.findMany({
      where: {
        userId,
        year,
        month,
      },
    });

    return NextResponse.json(progress);
  } catch (error) {
    console.error("Erreur GET:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await request.json();
    const { day, month, year } = body;

    // Vérifier si déjà déverrouillé
    const existing = await prisma.calendrierProgress.findUnique({
      where: {
        userId_day_month_year: {
          userId,
          day,
          month,
          year,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Case déjà déverrouillée" },
        { status: 400 }
      );
    }

    // Créer la progression
    const progress = await prisma.calendrierProgress.create({
      data: {
        userId,
        day,
        month,
        year,
        points: 10,
      },
    });

    return NextResponse.json(progress);
  } catch (error) {
    console.error("Erreur POST:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
