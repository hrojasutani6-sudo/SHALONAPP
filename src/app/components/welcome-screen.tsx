import { Package, Truck, Shield, Zap, ScanSearch, Sparkles, MapPinned } from 'lucide-react';
import { Button } from './ui/button';

interface WelcomeScreenProps {
  onNext: () => void;
  onTrack: () => void;
}

export function WelcomeScreen({ onNext, onTrack }: WelcomeScreenProps) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[radial-gradient(circle_at_top_right,#ffadb3_0%,#ef2028_33%,#920c17_100%)] px-4 pb-4 pt-4 text-white">
      <div className="absolute -left-10 top-16 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-12 bottom-16 h-36 w-36 rounded-full bg-black/10 blur-3xl" />
      <div className="absolute left-6 top-28 h-20 w-20 rounded-full bg-white/8 blur-2xl" />
      <div className="absolute inset-x-4 bottom-24 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="relative flex flex-1 flex-col justify-between text-center min-h-0">
        <div className="w-full">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/90 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            Experiencia express en Peru
          </div>

          <div className="relative mb-3">
            <div className="absolute inset-0 mx-auto h-20 w-20 rounded-full bg-white/10 blur-2xl" />
            <div className="relative mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-[22px] bg-white text-[#E31E24] shadow-[0_18px_45px_rgba(0,0,0,0.2)]">
              <Package className="h-8 w-8" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-[1.75rem] font-bold leading-tight">Shalom Envios Peru</h1>
          <p className="mx-auto mt-1.5 max-w-[300px] text-[13px] leading-5 text-white/88">
            Cotiza, programa recojo y rastrea tus paquetes con una experiencia movil clara, rapida y confiable.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 text-left">
            <div className="rounded-2xl border border-white/18 bg-white/12 p-2.5 backdrop-blur-sm shadow-[0_10px_26px_rgba(0,0,0,0.12)]">
              <p className="text-xs uppercase tracking-[0.16em] text-white/70">Cobertura</p>
              <p className="mt-1.5 text-sm font-semibold leading-5">Lima, Arequipa y mas</p>
            </div>
            <div className="rounded-2xl border border-white/18 bg-white/12 p-2.5 backdrop-blur-sm shadow-[0_10px_26px_rgba(0,0,0,0.12)]">
              <p className="text-xs uppercase tracking-[0.16em] text-white/70">Pagos</p>
              <p className="mt-1.5 text-sm font-semibold leading-5">Yape, Plin y tarjetas</p>
            </div>
          </div>
        </div>

        <div className="my-4 grid w-full gap-2.5 text-left">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-white/16 bg-white/14 p-2.5 backdrop-blur-sm shadow-[0_10px_28px_rgba(0,0,0,0.12)]">
              <Zap className="mb-1.5 h-4 w-4" />
              <p className="text-[13px] leading-5">Registro express para emprendedores.</p>
            </div>
            <div className="rounded-2xl border border-white/16 bg-white/14 p-2.5 backdrop-blur-sm shadow-[0_10px_28px_rgba(0,0,0,0.12)]">
              <Truck className="mb-1.5 h-4 w-4" />
              <p className="text-[13px] leading-5">Tracking visible con hitos del envio.</p>
            </div>
          </div>
          <div className="rounded-[24px] border border-white/18 bg-black/10 px-4 py-2.5 backdrop-blur-sm shadow-[0_10px_28px_rgba(0,0,0,0.12)]">
            <div className="flex items-center gap-3">
              <Shield className="h-4 w-4 flex-shrink-0" />
              <div>
                <p className="text-[13px] font-semibold">Experiencia clara y segura</p>
                <p className="mt-0.5 text-[11px] leading-4 text-white/78">Pagos protegidos, lectura simple y seguimiento accesible desde el celular.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative rounded-[28px] border border-white/16 bg-white/10 p-2.5 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
        <div className="grid gap-2">
          <Button
            onClick={onNext}
            className="h-11 w-full rounded-2xl bg-white text-[#E31E24] shadow-[0_18px_35px_rgba(0,0,0,0.18)] hover:bg-gray-100 text-base font-bold"
          >
            ¡EMPEZAR AHORA!
          </Button>
          <Button
            variant="outline"
            onClick={onTrack}
            className="h-10 w-full rounded-2xl border-2 border-white/65 bg-white/10 text-white hover:bg-white/15"
          >
            <ScanSearch className="mr-2 h-5 w-5" />
            Validar o rastrear envio
          </Button>
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-2 text-[11px] text-white/85">
          <MapPinned className="h-4 w-4" />
          <span>Atencion activa en Lima Metropolitana y principales regiones</span>
        </div>
        <p className="mt-1.5 text-center text-[13px] text-white/90">
          ¿Ya tienes cuenta? <button className="underline font-bold" onClick={onNext}>Ingresa aqui</button>
        </p>
      </div>
    </div>
  );
}
