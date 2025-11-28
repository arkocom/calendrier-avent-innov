import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const year = 2025;

    // Récupérer les utilisateurs avec leurs points totaux
    const userProgress = await prisma.calendrierProgress.groupBy({
      by: ['userId'],
      where: {
        year,
      },
      _sum: {
        points: true,
      },
      _count: {
        day: true,
      },
    });

    // Récupérer les informations des utilisateurs
    const leaderboard = await Promise.all(
      userProgress.map(async (progress) => {
        const user = await prisma.user.findUnique({
          where: { id: progress.userId },
          select: { name: true, email: true },
        });

        const userName = user?.name || user?.email || 'Utilisateur';

        return {
          userId: progress.userId,
          userName,
          userEmail: user?.email || '',
          totalPoints: progress._sum.points || 0,
          unlockedDays: progress._count.day || 0,
        };
      })
    );

    // Trier par points décroissants
    leaderboard.sort((a, b) => b.totalPoints - a.totalPoints);

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error("Erreur:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
