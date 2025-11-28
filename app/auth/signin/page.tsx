'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';

export default function SignInPage() {
  const router = useRouter();

  useEffect(() => {
    // Rediriger automatiquement vers l'application principale
    const timer = setTimeout(() => {
      window.location.href = 'https://app.innov-boulon.fr/auth/signin?callbackUrl=https://app.innov-boulon.fr';
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleRedirect = () => {
    window.location.href = 'https://app.innov-boulon.fr/auth/signin?callbackUrl=https://app.innov-boulon.fr';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50 flex items-center justify-center">
      <Card className="p-8 max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <Calendar className="h-16 w-16 text-red-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Calendrier de l'Avent
          </h1>
          <p className="text-gray-600">
            Vous devez vous connecter pour accéder au calendrier
          </p>
        </div>
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Redirection automatique vers la page de connexion...
          </p>
          <Button onClick={handleRedirect} className="w-full">
            Se connecter maintenant
          </Button>
        </div>
      </Card>
    </div>
  );
}
