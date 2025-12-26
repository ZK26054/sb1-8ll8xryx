'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { X, Settings } from 'lucide-react';
import Cookies from 'js-cookie';

export const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = Cookies.get('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptAll = () => {
    const consent = {
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    };
    
    Cookies.set('cookie-consent', JSON.stringify(consent), { expires: 365 });
    setShowBanner(false);
  };

  const acceptSelected = () => {
    const consent = {
      ...preferences,
      timestamp: new Date().toISOString(),
    };
    
    Cookies.set('cookie-consent', JSON.stringify(consent), { expires: 365 });
    setShowBanner(false);
    setShowSettings(false);
  };

  const rejectAll = () => {
    const consent = {
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    };
    
    Cookies.set('cookie-consent', JSON.stringify(consent), { expires: 365 });
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <Card className="bg-gray-900 border-gray-700 max-w-4xl mx-auto">
        <CardContent className="p-6">
          {!showSettings ? (
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-2">Gestion des cookies</h3>
                <p className="text-gray-300 text-sm">
                  Nous utilisons des cookies pour améliorer votre expérience sur notre site. 
                  Certains cookies sont nécessaires au fonctionnement du site, d'autres nous aident 
                  à analyser le trafic et à personnaliser le contenu.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSettings(true)}
                  className="text-gray-300 hover:text-white"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Paramètres
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={rejectAll}
                  className="border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Refuser
                </Button>
                <Button
                  size="sm"
                  onClick={acceptAll}
                  className="bg-white text-black hover:bg-gray-200"
                >
                  Accepter tout
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white">Paramètres des cookies</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSettings(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">Cookies nécessaires</h4>
                    <p className="text-sm text-gray-400">
                      Requis pour le fonctionnement du site (panier, connexion)
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.necessary}
                    disabled
                    className="w-4 h-4"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">Cookies analytiques</h4>
                    <p className="text-sm text-gray-400">
                      Nous aident à comprendre comment vous utilisez le site
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={(e) => setPreferences(prev => ({ ...prev, analytics: e.target.checked }))}
                    className="w-4 h-4"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-white">Cookies marketing</h4>
                    <p className="text-sm text-gray-400">
                      Utilisés pour personnaliser les publicités
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={(e) => setPreferences(prev => ({ ...prev, marketing: e.target.checked }))}
                    className="w-4 h-4"
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-2 mt-6">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSettings(false)}
                  className="border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  Annuler
                </Button>
                <Button
                  size="sm"
                  onClick={acceptSelected}
                  className="bg-white text-black hover:bg-gray-200"
                >
                  Sauvegarder
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};