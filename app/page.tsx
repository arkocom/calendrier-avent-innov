'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Gift, Trophy, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function HomePage() {
  const [currentDay, setCurrentDay] = useState(1);

  useEffect(() => {
    setCurrentDay(new Date().getDate());
  }, []);

  const days = Array.from({ length: 24 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-red-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Calendrier de l'Avent
                </h1>
                <p className="text-sm text-gray-600">Innov'BOULON</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Link href="/classement">
                <Button variant="outline">
                  <Trophy className="h-4 w-4 mr-2" />
                  Classement
                </Button>
              </Link>
              <Link href="https://app.innov-boulon.fr">
                <Button>
                  Retour à l'app
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 text-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              🎄 Décembre 2025 🎄
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Ouvrez une case chaque jour pour découvrir le saint du jour et
              gagner des points !
            </p>
            <div className="flex justify-center gap-4 text-lg">
              <div className="bg-white rounded-lg px-6 py-3 shadow-md">
                <span className="font-semibold text-red-600">Jour {currentDay}</span>
                <span className="text-gray-500"> / 24</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Calendar Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {days.map((day, index) => {
              const isAvailable = day <= currentDay;
              const isPast = day < currentDay;

              return (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02, duration: 0.3 }}
                >
                  <Link
                    href={isAvailable ? `/jour/${day}` : '#'}
                    className={!isAvailable ? 'pointer-events-none' : ''}
                  >
                    <Card
                      className={`
                        relative overflow-hidden cursor-pointer transition-all duration-300
                        ${
                          isAvailable
                            ? 'hover:scale-105 hover:shadow-xl'
                            : 'opacity-50'
                        }
                        ${
                          day === currentDay
                            ? 'ring-4 ring-red-500 ring-offset-2'
                            : ''
                        }
                        ${isPast ? 'bg-gray-50' : 'bg-white'}
                      `}
                    >
                      <div className="aspect-square flex flex-col items-center justify-center p-6">
                        <div className="text-5xl font-bold text-gray-800 mb-2">
                          {day}
                        </div>
                        <Gift
                          className={`h-8 w-8 ${
                            isAvailable ? 'text-red-500' : 'text-gray-300'
                          }`}
                        />
                        {day === currentDay && (
                          <motion.div
                            className="absolute top-2 right-2"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                          >
                            <span className="text-2xl">✨</span>
                          </motion.div>
                        )}
                        {!isAvailable && (
                          <div className="absolute inset-0 bg-gray-900/20 backdrop-blur-[2px] flex items-center justify-center">
                            <span className="text-4xl">🔒</span>
                          </div>
                        )}
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600">
        <p>© 2025 Innov'BOULON - Calendrier de l'Avent</p>
      </footer>
    </div>
  );
}
