import { useState } from 'react';
import { WelcomeScreen } from './components/welcome-screen';
import { LoginScreen } from './components/login-screen';
import { QuoteScreen } from './components/quote-screen';
import { PackageDetailsScreen } from './components/package-details-screen';
import { PaymentScreen } from './components/payment-screen';
import { ConfirmationScreen } from './components/confirmation-screen';
import { JourneyMap } from './components/journey-map';
import { Button } from './components/ui/button';
import { Map, Smartphone } from 'lucide-react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [showJourneyMap, setShowJourneyMap] = useState(false);
  const [confirmationInitialTracking, setConfirmationInitialTracking] = useState(false);

  const screens = [
    <WelcomeScreen
      onNext={() => {
        setConfirmationInitialTracking(false);
        setCurrentScreen(1);
      }}
      onTrack={() => {
        setConfirmationInitialTracking(true);
        setCurrentScreen(5);
      }}
    />,
    <LoginScreen onNext={() => setCurrentScreen(2)} />,
    <QuoteScreen onNext={() => setCurrentScreen(3)} />,
    <PackageDetailsScreen onNext={() => setCurrentScreen(4)} />,
    <PaymentScreen
      onNext={() => {
        setConfirmationInitialTracking(false);
        setCurrentScreen(5);
      }}
    />,
    <ConfirmationScreen
      key={confirmationInitialTracking ? 'tracking' : 'summary'}
      initialTrackingOpen={confirmationInitialTracking}
      onReset={() => {
        setConfirmationInitialTracking(false);
        setCurrentScreen(0);
      }}
    />
  ];

  if (showJourneyMap) {
    return (
      <div className="size-full flex flex-col">
        <div className="p-4 bg-[#E31E24] border-b flex justify-between items-center">
          <h2 className="text-sm text-white font-semibold">Journey Map - Tracking Inclusivo Shalom</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowJourneyMap(false)}
            className="bg-white text-[#E31E24] border-white hover:bg-gray-100"
          >
            <Smartphone className="w-4 h-4 mr-2" />
            Ver prototipo
          </Button>
        </div>
        <div className="flex-1 overflow-hidden">
          <JourneyMap />
        </div>
      </div>
    );
  }

  return (
    <div className="size-full flex items-center justify-center bg-[radial-gradient(circle_at_top,#fff3f4_0%,#eef7fa_36%,#dfe8ec_100%)] px-4 py-6">
      <div className="relative w-full max-w-md h-full max-h-[844px] overflow-hidden rounded-[38px] border-[10px] border-slate-950 bg-white shadow-[0_32px_90px_rgba(15,23,42,0.28)] flex flex-col before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_18%)] before:z-10">
        <div className="absolute left-1/2 top-0 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-slate-950" />
        <div className="absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-white/10 to-transparent" />
        <div className="absolute top-4 right-4 z-10">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowJourneyMap(true)}
            className="bg-white/92 backdrop-blur border-[#E31E24]/20 text-[#E31E24] hover:bg-[#E31E24]/5 rounded-xl shadow-sm"
          >
            <Map className="w-4 h-4 mr-2" />
            Journey Map
          </Button>
        </div>

        <div className="flex-1 overflow-hidden">
          {screens[currentScreen]}
        </div>

        <div className="flex justify-center gap-2 border-t border-slate-100 bg-white/96 py-4 backdrop-blur-sm">
          {screens.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentScreen(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentScreen
                  ? 'bg-[#E31E24] w-6 shadow-[0_0_0_4px_rgba(227,30,36,0.12)]'
                  : 'bg-gray-300 w-2 hover:bg-gray-400'
              }`}
              aria-label={`Ir a pantalla ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}