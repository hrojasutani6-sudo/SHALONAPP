import { Package, User, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Textarea } from './ui/textarea';

interface PackageDetailsScreenProps {
  onNext: () => void;
}

export function PackageDetailsScreen({ onNext }: PackageDetailsScreenProps) {
  return (
    <div className="flex h-full flex-col bg-[linear-gradient(180deg,#eef9fb_0%,#d8eef3_100%)]">
      <div className="bg-[#E31E24] px-5 pt-5 pb-6 text-white">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="inline-flex rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
          Registro guiado
          </div>
          <div className="rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-white/90">Paso 2 de 4</div>
        </div>
        <h2 className="mb-1 text-[1.9rem] font-bold leading-tight">📝 DATOS DEL ENVIO</h2>
        <p className="text-sm leading-6 text-white/90">Completa el despacho con datos claros y direcciones listas para Peru.</p>
      </div>

      <div className="flex-1 overflow-auto px-5 pb-5 pt-4">
        <Card className="mb-4 bg-white p-4 shadow-[0_18px_38px_rgba(20,65,82,0.12)]">
          <div className="mb-3 flex items-center gap-2">
            <User className="w-5 h-5 text-[#E31E24]" />
            <h3 className="text-sm font-semibold">Remitente</h3>
          </div>

          <div className="mb-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-[#E31E24]/10 px-3 py-1 font-semibold text-[#E31E24]">Lima Metropolitana</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">Recojo hoy</span>
          </div>

          <div className="space-y-2.5">
            <div>
              <Label htmlFor="sender-name">Nombre completo</Label>
              <Input
                id="sender-name"
                placeholder="Tu nombre"
                className="mt-1"
                defaultValue="Carlos Ramírez"
              />
            </div>
            <div>
              <Label htmlFor="sender-phone">Teléfono</Label>
              <Input
                id="sender-phone"
                type="tel"
                placeholder="987 654 321"
                className="mt-1"
                defaultValue="987 654 321"
              />
            </div>
            <div>
              <Label htmlFor="sender-address">Dirección de recolección</Label>
              <Textarea
                id="sender-address"
                placeholder="Av., calle, referencia..."
                className="mt-1 resize-none"
                rows={2}
                defaultValue="Av. Arequipa 1840, Lince, Lima"
              />
            </div>
          </div>
        </Card>

        <Card className="mb-4 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#E31E24]" />
            <h3 className="text-sm font-semibold">Destinatario</h3>
          </div>

          <div className="mb-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">Destino interprovincial</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">Entrega estimada 2-4 dias</span>
          </div>

          <div className="space-y-2.5">
            <div>
              <Label htmlFor="recipient-name">Nombre completo</Label>
              <Input
                id="recipient-name"
                placeholder="Nombre del destinatario"
                className="mt-1"
                defaultValue="Lucia Quispe"
              />
            </div>
            <div>
              <Label htmlFor="recipient-phone">Teléfono</Label>
              <Input
                id="recipient-phone"
                type="tel"
                placeholder="959 123 456"
                className="mt-1"
                defaultValue="959 123 456"
              />
            </div>
            <div>
              <Label htmlFor="recipient-address">Dirección de entrega</Label>
              <Textarea
                id="recipient-address"
                placeholder="Av., calle, referencia..."
                className="mt-1 resize-none"
                rows={2}
                defaultValue="Calle Jerusalen 325, Yanahuara, Arequipa"
              />
            </div>
          </div>
        </Card>

        <Card className="bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <Package className="w-5 h-5 text-[#E31E24]" />
            <h3 className="text-sm font-semibold">Contenido del paquete</h3>
          </div>

          <div className="mb-3 rounded-2xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">
            Completa solo la informacion necesaria para acelerar la clasificacion del paquete y evitar errores de despacho.
          </div>

          <div className="space-y-2.5">
            <div>
              <Label htmlFor="content">¿Qué contiene?</Label>
              <Input
                id="content"
                placeholder="Ej: Ropa, documentos, electrónicos..."
                className="mt-1"
                defaultValue="Prendas de vestir y accesorios"
              />
            </div>
            <div>
              <Label htmlFor="value">Valor declarado (opcional)</Label>
              <Input
                id="value"
                type="number"
                placeholder="S/ 0.00"
                className="mt-1"
                defaultValue="180"
              />
            </div>
            <div>
              <Label htmlFor="notes">Notas adicionales (opcional)</Label>
              <Textarea
                id="notes"
                placeholder="Instrucciones especiales..."
                className="mt-1 resize-none"
                rows={2}
                defaultValue="Entregar en recepcion y llamar 10 minutos antes."
              />
            </div>
          </div>
        </Card>
      </div>

      <div className="shrink-0 border-t bg-white p-5 shadow-lg">
        <Button
          onClick={onNext}
          className="h-12 w-full rounded-2xl bg-[#E31E24] text-base font-bold text-white shadow-lg hover:bg-[#C01A20]"
        >
          💳 ¡IR A PAGAR!
        </Button>
      </div>
    </div>
  );
}
