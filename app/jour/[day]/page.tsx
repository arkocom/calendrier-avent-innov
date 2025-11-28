'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowLeft, Gift, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import toast from 'react-hot-toast';

interface Ephemeride {
  id: string;
  day: number;
  month: number;
  saintName: string;
  saintNameShort?: string;
  description: string;
  tradition: string;
  quote: string;
  imageUrl: string;
}

export default function DayPage() {
  const params = useParams();
  const router = useRouter();
  const day = parseInt(params.day as string);
  const [ephemeride, setEphemeride] = useState<Ephemeride | null>(null);
  const [loading, setLoading] = useState(true);
  const [unlocking, setUnlocking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    fetchEphemeride();
  }, [day]);

  const fetchEphemeride = async () => {
    try {
      const res = await fetch(`/api/ephemerides?day=${day}&month=12`);
      if (res.ok) {
        const data = await res.json();
        setEphemeride(data);
      } else {
        toast.error('Impossible de charger les données');
      }
    } catch (error) {
      toast.error('Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async () => {
    setUnlocking(true);
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ day, month: 12, year: 2025 }),
      });

      if (res.ok) {
        setUnlocked(true);
        toast.success('🎉 Case déverrouillée ! +10 points');
      } else {
        const data = await res.json();
        toast.error(data.error || 'Erreur');
      }
    } catch (error) {
      toast.error('Erreur de connexion');
    } finally {
      setUnlocking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!ephemeride) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-gray-600">Aucune donnée disponible pour ce jour</p>
          <Link href="/">
            <Button className="mt-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour au calendrier
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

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
              <Calendar className="h-6 w-6 text-red-600" />
              <span className="font-semibold">Jour {day}</span>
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
          <Card className="max-w-2xl mx-auto p-8">
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.8 }}
                className="inline-block"
              >
                <div className="text-7xl mb-4">🎄</div>
              </motion.div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {ephemeride.saintName}
              </h1>
              <p className="text-gray-600">Le {day} décembre 2025</p>
            </div>

            {ephemeride.description && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                  Description
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {ephemeride.description}
                </p>
              </div>
            )}

            {ephemeride.tradition && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Gift className="h-5 w-5 text-red-500" />
                  Tradition
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {ephemeride.tradition}
                </p>
              </div>
            )}

            {ephemeride.quote && (
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <p className="text-gray-800 italic">"{ephemeride.quote}"</p>
              </div>
            )}

            {!unlocked && (
              <div className="text-center mt-8">
                <Button
                  size="lg"
                  onClick={handleUnlock}
                  disabled={unlocking}
                  className="bg-gradient-to-r from-red-500 to-green-600 hover:from-red-600 hover:to-green-700"
                >
                  {unlocking ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                      Déverrouillage...
                    </>
                  ) : (
                    <>
                      <Gift className="h-5 w-5 mr-2" />
                      Déverrouiller cette case
                    </>
                  )}
                </Button>
              </div>
            )}

            {unlocked && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center mt-8 bg-green-50 rounded-lg p-6"
              >
                <div className="text-5xl mb-3">🎉</div>
                <h3 className="text-2xl font-bold text-green-700 mb-2">
                  Félicitations !
                </h3>
                <p className="text-green-600">Vous avez gagné +10 points</p>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
