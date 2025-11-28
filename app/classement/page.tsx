'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Trophy, ArrowLeft, Medal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';

interface LeaderboardEntry {
  userId: string;
  userName: string;
  userEmail: string;
  unlockedDays: number;
  totalPoints: number;
}

export default function ClassementPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) {
        const data = await res.json();
        setLeaderboard(data);
      }
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMedalIcon = (rank: number) => {
    if (rank === 1) return <span className="text-4xl">🥇</span>;
    if (rank === 2) return <span className="text-4xl">🥈</span>;
    if (rank === 3) return <span className="text-4xl">🥉</span>;
    return <span className="text-2xl font-bold text-gray-400">#{rank}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour au calendrier
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-yellow-600" />
              <span className="font-semibold">Classement</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                🏆 Classement
              </h1>
              <p className="text-gray-600">
                Découvrez qui est en tête du calendrier de l'avent !
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-500 border-t-transparent"></div>
              </div>
            ) : leaderboard.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-gray-600">
                  Aucun participant pour le moment. Soyez le premier !
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {leaderboard.map((entry, index) => (
                  <motion.div
                    key={entry.userId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      className={`p-6 ${
                        index < 3 ? 'ring-2 ring-yellow-400' : ''
                      }`}
                    >
                      <div className="flex items-center gap-6">
                        <div className="flex-shrink-0 w-16 text-center">
                          {getMedalIcon(index + 1)}
                        </div>
                        <div className="flex-grow">
                          <h3 className="font-semibold text-lg text-gray-900">
                            {entry.userName || entry.userEmail}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {entry.unlockedDays} case{entry.unlockedDays > 1 ? 's' : ''} déverrouillée{entry.unlockedDays > 1 ? 's' : ''}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-red-600">
                            {entry.totalPoints}
                          </div>
                          <div className="text-sm text-gray-600">points</div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
