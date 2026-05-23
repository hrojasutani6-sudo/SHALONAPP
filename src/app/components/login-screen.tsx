import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface LoginScreenProps {
  onNext: () => void;
}

export function LoginScreen({ onNext }: LoginScreenProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,#ebf9fc_0%,#d8eef3_100%)]">
      <div className="bg-[#E31E24] px-5 pb-5 pt-5 text-white">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="inline-flex rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
            Acceso rapido
          </div>
          <div className="rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-white/90">
            Ingreso seguro
          </div>
        </div>
        <h2 className="mb-1 text-[1.9rem] font-bold leading-tight">Ingresa y gestiona tus envios en segundos</h2>
        <p className="max-w-[290px] text-sm leading-6 text-white/90">Una entrada simple, confiable y lista para usar en Peru.</p>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-4 pt-3">
        <div className="rounded-[26px] border border-white/80 bg-white/95 p-3 shadow-[0_18px_35px_rgba(20,65,82,0.1)]">
          <div className="mb-2.5 rounded-2xl bg-[linear-gradient(135deg,#fff5f6_0%,#fff_100%)] px-3 py-2.5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E31E24]">Ingreso recomendado</p>
                <p className="mt-1 text-[13px] font-semibold text-slate-900">Continua con Google o correo</p>
              </div>
              <div className="rounded-full bg-[#E31E24]/10 px-2.5 py-1 text-[11px] font-semibold text-[#E31E24]">Sin friccion</div>
            </div>
          </div>

          <div className="mb-2.5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-[#E31E24]/8 px-2 py-2">
              <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500">Tiempo</p>
              <p className="mt-0.5 text-[13px] font-bold text-slate-900">30 seg</p>
            </div>
            <div className="rounded-2xl bg-[#E31E24]/8 px-2 py-2">
              <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500">Soporte</p>
              <p className="mt-0.5 text-[13px] font-bold text-slate-900">24/7</p>
            </div>
            <div className="rounded-2xl bg-[#E31E24]/8 px-2 py-2">
              <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500">Seguridad</p>
              <p className="mt-0.5 text-[13px] font-bold text-slate-900">SSL</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <Button
              className="h-10 w-full gap-3 rounded-2xl border-2 border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
              onClick={onNext}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continuar con Google
            </Button>

            <Button
              className="h-10 w-full gap-3 rounded-2xl border-2 border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
              onClick={onNext}
            >
              <svg className="h-5 w-5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Continuar con Facebook
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase">
                <span className="bg-white px-2 text-gray-600">O continua con</span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <Label htmlFor="email" className="text-[13px] text-gray-700">Correo electrónico</Label>
                <Input id="email" type="email" placeholder="tu@email.com" className="mt-1 h-9 border-gray-300 bg-white" />
              </div>
              <div>
                <Label htmlFor="password" className="text-[13px] text-gray-700">Contraseña</Label>
                <Input id="password" type="password" placeholder="••••••••" className="mt-1 h-9 border-gray-300 bg-white" />
              </div>
            </div>

            <Button className="h-10 w-full rounded-2xl bg-[#E31E24] text-white font-bold shadow-[0_16px_30px_rgba(227,30,36,0.24)] hover:bg-[#C01A20]" onClick={onNext}>
              INGRESAR
            </Button>

            <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
              <div className="rounded-full bg-slate-50 px-3 py-1.5">Direcciones guardadas</div>
              <div className="rounded-full bg-slate-50 px-3 py-1.5">Tracking centralizado</div>
            </div>
          </div>
        </div>

        <div className="mt-2 rounded-2xl border border-white/80 bg-white/90 px-4 py-2 text-center shadow-sm">
          <p className="text-[13px] text-gray-700">
            ¿No tienes cuenta? <button className="font-bold text-[#E31E24] underline" onClick={onNext}>¡Regístrate GRATIS!</button>
          </p>
        </div>
      </div>
    </div>
  );
}
