import { CheckCircle, Package, MapPin, Calendar, Truck, ScanSearch, ArrowLeft, Clock3 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useMemo, useState } from 'react';

interface ConfirmationScreenProps {
  onReset: () => void;
  initialTrackingOpen?: boolean;
}

export function ConfirmationScreen({ onReset, initialTrackingOpen = false }: ConfirmationScreenProps) {
  const [showTracking, setShowTracking] = useState(initialTrackingOpen);
  const trackingCode = useMemo(
    () => 'SHA-' + Math.random().toString(36).slice(2, 11).toUpperCase(),
    []
  );

  const trackingSteps = [
    {
      title: 'Orden confirmada',
      detail: 'Pago validado y guia generada correctamente en Shalom Peru.',
      time: 'Hoy · 10:24 AM',
      status: 'done',
    },
    {
      title: 'Recojo programado',
      detail: 'Unidad asignada para recoger el paquete en tu direccion de Lince.',
      time: 'Manana · 9:00 AM - 1:00 PM',
      status: 'current',
    },
    {
      title: 'En camino al centro logistico',
      detail: 'Tu paquete ingresara a clasificacion en la sede Lima Centro.',
      time: 'Pendiente',
      status: 'upcoming',
    },
    {
      title: 'Entrega al destinatario',
      detail: 'Entrega estimada en Yanahuara, Arequipa el 30 de abril de 2026.',
      time: 'Pendiente',
      status: 'upcoming',
    },
  ];

  if (showTracking) {
    return (
      <div className="flex h-full flex-col bg-[linear-gradient(180deg,#eef9fb_0%,#d8eef3_100%)]">
        <div className="bg-[#E31E24] px-4 pt-4 pb-5 text-white">
          <button
            type="button"
            onClick={() => (initialTrackingOpen ? onReset() : setShowTracking(false))}
            className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-white/14 px-3 py-1.5 text-[13px] font-semibold text-white transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" />
            {initialTrackingOpen ? 'Volver al inicio' : 'Volver al resumen'}
          </button>
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12">
              <ScanSearch className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-[1.55rem] font-bold leading-tight">Seguimiento en tiempo real</h2>
              <p className="mt-0.5 text-[13px] text-white/90">Codigo {trackingCode}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto px-4 pb-4 pt-3">
          <Card className="mb-3 border-2 border-[#E31E24]/20 bg-white p-3.5 shadow-lg">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-semibold text-slate-500">Estado actual</p>
                <h3 className="mt-1 text-base font-bold text-slate-900">Recojo programado</h3>
                <p className="mt-1.5 text-[13px] leading-5 text-slate-600">El courier pasara por tu paquete manana entre 9:00 AM y 1:00 PM en Lima.</p>
              </div>
              <div className="rounded-2xl bg-amber-50 px-3 py-2 text-center text-amber-800">
                <Clock3 className="mx-auto mb-1.5 h-4 w-4" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em]">Siguiente evento</p>
                <p className="mt-0.5 text-[13px] font-bold">En 18 h</p>
              </div>
            </div>
          </Card>

          <Card className="mb-3 bg-white p-3.5 shadow-sm">
            <h3 className="mb-3 text-base font-bold text-gray-900">Linea de seguimiento</h3>
            <div className="space-y-3">
              {trackingSteps.map((step, index) => {
                const isDone = step.status === 'done';
                const isCurrent = step.status === 'current';

                return (
                  <div key={step.title} className="flex gap-3 rounded-2xl bg-slate-50/80 p-2.5">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm ${
                          isDone
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : isCurrent
                              ? 'border-[#E31E24] bg-[#E31E24] text-white'
                              : 'border-slate-200 bg-white text-slate-400'
                        }`}
                      >
                        {index + 1}
                      </div>
                      {index < trackingSteps.length - 1 && (
                        <div className={`mt-2 h-10 w-0.5 ${isDone || isCurrent ? 'bg-[#E31E24]/40' : 'bg-slate-200'}`} />
                      )}
                    </div>

                    <div className="flex-1 pb-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-[13px] font-semibold text-slate-900">{step.title}</h4>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isDone
                            ? 'bg-emerald-50 text-emerald-700'
                            : isCurrent
                              ? 'bg-[#E31E24]/10 text-[#E31E24]'
                              : 'bg-slate-100 text-slate-500'
                        }`}>
                          {step.time}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-5 text-slate-600">{step.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="bg-white p-3.5 shadow-sm">
            <h3 className="mb-2.5 font-bold text-gray-800">Informacion del envio</h3>
            <div className="space-y-2.5 text-[13px] text-slate-700">
              <div className="flex items-center justify-between">
                <span>Origen</span>
                <span className="font-semibold">Lima</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Destino</span>
                <span className="font-semibold">Arequipa</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Servicio</span>
                <span className="font-semibold">Estandar 2-4 dias</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="border-t bg-white p-4">
          <Button
            variant="outline"
            className="h-10 w-full border-2 border-[#E31E24] text-[#E31E24] font-bold hover:bg-[#E31E24]/5"
            onClick={() => (initialTrackingOpen ? onReset() : setShowTracking(false))}
          >
            {initialTrackingOpen ? 'Volver al inicio' : 'Volver al comprobante'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[linear-gradient(180deg,#eef9fb_0%,#d8eef3_100%)]">
      <div className="bg-[#E31E24] px-4 pt-4 pb-7 text-center text-white">
        <div className="mb-2.5 flex items-center justify-between gap-3 text-left">
          <div className="inline-flex rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">Confirmacion</div>
          <div className="rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-white/90">Paso 4 de 4</div>
        </div>
        <CheckCircle className="mx-auto mb-2.5 h-14 w-14" strokeWidth={2.5} />
        <h2 className="mb-1.5 text-[1.65rem] font-bold">¡ENVIO CONFIRMADO!</h2>
        <p className="text-[13px] leading-5 text-white/90">Tu paquete ya ingreso al flujo de Shalom Peru.</p>
      </div>

      <div className="-mt-4 flex-1 overflow-auto px-4 pb-4 pt-3">
        <Card className="mb-3 border-2 border-[#E31E24]/30 bg-white p-3.5 text-center shadow-[0_18px_35px_rgba(227,30,36,0.14)]">
          <p className="mb-2 text-[13px] font-bold text-gray-700">CODIGO DE SEGUIMIENTO</p>
          <div className="mb-2.5 rounded-lg border-2 border-dashed border-[#E31E24] bg-[#E31E24]/10 p-3 text-[1.45rem] font-mono font-bold text-[#E31E24]">
            {trackingCode}
          </div>
          <p className="text-[13px] font-medium text-gray-700">
            Guarda este codigo para rastrear desde cualquier pantalla.
          </p>
        </Card>

        <div className="mb-3 grid grid-cols-3 gap-2.5 text-center">
          <Card className="bg-white p-2.5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Ruta</p>
            <p className="mt-1 text-[13px] font-bold text-slate-900">LIM → AQP</p>
          </Card>
          <Card className="bg-white p-2.5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Entrega</p>
            <p className="mt-1 text-[13px] font-bold text-slate-900">2-4 dias</p>
          </Card>
          <Card className="bg-white p-2.5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Estado</p>
            <p className="mt-1 text-[13px] font-bold text-[#E31E24]">Activo</p>
          </Card>
        </div>

        <Card className="mb-3 bg-white p-3.5 shadow-sm">
          <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-800">
            <Package className="w-5 h-5 text-[#E31E24]" />
            Detalles del envio
          </h3>

          <div className="space-y-2.5 text-[13px]">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Tipo de servicio</span>
              <span className="font-bold">Estandar (2-4 dias)</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t-2 border-dashed">
              <span className="text-gray-600">Total pagado</span>
              <span className="text-lg font-bold text-[#E31E24]">S/ 49</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Metodo de pago</span>
              <span className="font-semibold">Yape / Tarjeta •••• 3456</span>
            </div>
          </div>
        </Card>

        <Card className="mb-3 bg-white p-3.5 shadow-sm">
          <h3 className="mb-3 font-bold text-gray-800">Proximos pasos</h3>

          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#E31E24]/10">
                <Truck className="h-4 w-4 text-[#E31E24]" />
              </div>
              <div className="flex-1">
                <p className="mb-0.5 font-bold">Recojo programado</p>
                <p className="text-[13px] text-gray-600">
                  Manana entre 9:00 AM - 1:00 PM
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#E31E24]/10">
                <MapPin className="h-4 w-4 text-[#E31E24]" />
              </div>
              <div className="flex-1">
                <p className="mb-0.5 font-bold">Direccion de recojo</p>
                <p className="text-[13px] text-gray-600">
                  Av. Arequipa 1840, Lince, Lima
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#E31E24]/10">
                <Calendar className="h-4 w-4 text-[#E31E24]" />
              </div>
              <div className="flex-1">
                <p className="mb-0.5 font-bold">Entrega estimada</p>
                <p className="text-[13px] text-gray-600">
                  30 de abril, 2026
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-2 border-[#E31E24]/30 bg-[#E31E24]/10 p-3.5 shadow-sm">
          <p className="text-center text-[13px] font-medium text-gray-800">
            Confirmacion enviada a tu email.
          </p>
        </Card>
      </div>

      <div className="space-y-2 border-t bg-white p-4">
        <Button
          onClick={() => setShowTracking(true)}
          className="h-11 w-full rounded-2xl bg-[#E31E24] text-base font-bold text-white shadow-lg hover:bg-[#C01A20]"
        >
          ¡RASTREAR AHORA!
        </Button>
        <Button
          variant="outline"
          className="h-10 w-full rounded-2xl border-2 border-[#E31E24] text-[#E31E24] font-bold hover:bg-[#E31E24]/5"
          onClick={onReset}
        >
          Crear nuevo envio
        </Button>
      </div>
    </div>
  );
}
