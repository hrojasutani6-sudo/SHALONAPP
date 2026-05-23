import { MapPin, Info, Clock3, ShieldCheck, Package2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Carousel, CarouselContent, CarouselItem } from './ui/carousel';
import { useState } from 'react';

interface QuoteScreenProps {
  onNext: () => void;
}

export function QuoteScreen({ onNext }: QuoteScreenProps) {
  const [showPrice, setShowPrice] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('Caja Paquete S');

  const productTypes = [
    { name: 'Sobre documento', detail: 'Ideal para contratos y hojas A4', size: 'Hasta 0.5 kg' },
    { name: 'Caja Paquete S', detail: '20 x 30 x 12 cm', size: 'Peso max. 2 kg' },
    { name: 'Paquete mediano', detail: '35 x 25 x 18 cm', size: 'Peso max. 5 kg' },
    { name: 'Producto fragil', detail: 'Proteccion adicional', size: 'Manejo especial' },
  ];

  const handleCalculate = () => {
    setShowPrice(true);
  };

  return (
    <div className="flex h-full flex-col bg-[linear-gradient(180deg,#dff5ff_0%,#eef9fd_42%,#ffffff_100%)]">
      <div className="flex-1 overflow-auto px-4 pb-4 pt-3">
        <div className="mb-4">
          <div className="mb-2.5 flex items-center justify-between gap-3">
            <div className="inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E31E24] shadow-sm">
              Cotizador Shalom Peru
            </div>
            <div className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-600 shadow-sm">Paso 1 de 4</div>
          </div>

          <div className="mb-2.5 text-center">
            <h2 className="text-[1.8rem] font-bold leading-tight text-[#172554]">¿Qué tipo de producto deseas enviar?</h2>
            <p className="mt-1 text-[13px] leading-5 text-[#334155]">Elige el formato que mejor se adapta a tu envío.</p>
          </div>

          <Carousel opts={{ align: 'start', loop: false }} className="w-full">
            <CarouselContent className="-ml-3">
              {productTypes.map((product) => {
                const isSelected = selectedProduct === product.name;

                return (
                  <CarouselItem key={product.name} className="basis-[70%] pl-3 sm:basis-[52%]">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product.name)}
                      className={`w-full rounded-[24px] border bg-white p-3 text-center shadow-[0_16px_34px_rgba(15,23,42,0.08)] transition-all ${
                        isSelected ? 'border-[#E31E24]/45 ring-2 ring-[#E31E24]/15' : 'border-slate-100'
                      }`}
                    >
                      <p className="text-[15px] font-bold text-[#E31E24]">{product.name}</p>
                      <div className="mx-auto my-2.5 flex h-20 w-20 items-center justify-center rounded-[20px] bg-[linear-gradient(180deg,#ff6b72_0%,#ff2c35_100%)] shadow-[0_12px_24px_rgba(227,30,36,0.24)]">
                        <Package2 className="h-8 w-8 text-white" />
                      </div>
                      <p className="text-[13px] font-semibold text-slate-700">{product.size}</p>
                      <p className="mt-1 text-[11px] leading-4 text-slate-500">{product.detail}</p>
                    </button>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        </div>

        <div className="mb-3 rounded-[26px] border border-[#d7ecf7] bg-white/92 px-4 pb-3.5 pt-3.5 text-[#172554] shadow-[0_18px_35px_rgba(23,37,84,0.08)]">
          <h2 className="mb-1 text-[1.6rem] font-bold leading-tight">¡COTIZA AL INSTANTE!</h2>
          <p className="text-[13px] leading-5 text-slate-600">Precio transparente en segundos y con tarifas pensadas para Peru.</p>
        </div>

        <Card className="mb-3 border-white/80 p-3.5 shadow-[0_18px_35px_rgba(20,65,82,0.1)]">
          <div className="mb-2.5 flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Ruta sugerida</p>
              <p className="mt-1 text-base font-bold text-slate-900">Lima Centro → Arequipa</p>
            </div>
            <div className="rounded-2xl bg-[#fff1f2] px-3 py-2 text-right text-[#E31E24]">
              <p className="text-xs uppercase tracking-[0.14em]">Recojo</p>
              <p className="text-sm font-bold">Hoy mismo</p>
            </div>
          </div>

          <div className="mb-2.5 rounded-2xl bg-slate-50 px-3 py-2 text-[13px] text-slate-600">
            <span className="font-semibold text-slate-900">Tipo elegido:</span> {selectedProduct}
          </div>

          <div className="mb-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-2xl bg-slate-50 p-2.5">
              <div className="flex items-center gap-2 text-slate-600">
                <Clock3 className="h-4 w-4" />
                <span className="text-xs font-medium uppercase tracking-[0.12em]">Tiempo estimado</span>
              </div>
              <p className="mt-1 text-[13px] font-bold text-slate-900">2 a 4 dias</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-2.5">
              <div className="flex items-center gap-2 text-slate-600">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-xs font-medium uppercase tracking-[0.12em]">Cobertura</span>
              </div>
              <p className="mt-1 text-[13px] font-bold text-slate-900">Seguro incluido</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div>
              <Label htmlFor="origin" className="flex items-center gap-2 text-[13px]">
                <MapPin className="w-4 h-4" />
                Origen
              </Label>
              <Input
                id="origin"
                placeholder="Ciudad de origen"
                className="mt-1 h-10"
                defaultValue="Lima"
              />
            </div>

            <div>
              <Label htmlFor="destination" className="flex items-center gap-2 text-[13px]">
                <MapPin className="w-4 h-4" />
                Destino
              </Label>
              <Input
                id="destination"
                placeholder="Ciudad de destino"
                className="mt-1 h-10"
                defaultValue="Arequipa"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <Label htmlFor="weight" className="text-[13px]">Peso (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="1.5"
                  className="mt-1 h-10"
                  defaultValue="3"
                />
              </div>
              <div>
                <Label htmlFor="dimensions" className="text-[13px]">Dimensiones</Label>
                <Input
                  id="dimensions"
                  placeholder="20x15x10 cm"
                  className="mt-1 h-10"
                  defaultValue="35x25x18"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="reference" className="text-[13px]">Descripcion o referencia</Label>
              <Textarea
                id="reference"
                placeholder="Ej.: Caja sellada con cinta roja, contiene accesorios pequeños, entregar con referencia de tienda 12."
                className="mt-1 min-h-20 rounded-2xl border-gray-300 bg-white text-[13px] leading-5"
                defaultValue="Caja rotulada con nombre del destinatario y productos textiles doblados."
              />
            </div>
          </div>

          {!showPrice && (
            <Button
              onClick={handleCalculate}
              className="mt-3 h-10 w-full rounded-2xl bg-[#E31E24] text-sm font-bold text-white shadow-lg hover:bg-[#C01A20]"
            >
              🔍 ¡VER PRECIO AHORA!
            </Button>
          )}
        </Card>

        {showPrice && (
          <>
            <Card className="mb-4 border-[#E31E24]/20 bg-white p-4 shadow-[0_18px_35px_rgba(227,30,36,0.14)]">
              <div className="mb-3 flex items-center justify-between border-b-2 border-dashed border-[#E31E24]/20 pb-3">
                <span className="text-sm text-gray-700 font-semibold">💰 PRECIO TOTAL</span>
                <div className="flex items-center gap-1">
                  <span className="text-[1.75rem] text-[#E31E24] font-bold">S/ 49</span>
                </div>
              </div>

              <div className="text-sm text-gray-700 space-y-2 mb-3">
                <div className="flex justify-between">
                  <span>⚡ Envio estandar (2-4 dias)</span>
                  <span className="font-semibold">S/ 39</span>
                </div>
                <div className="flex justify-between">
                  <span>🛡️ Seguro incluido</span>
                  <span className="font-semibold">S/ 6</span>
                </div>
                <div className="flex justify-between">
                  <span>📋 Gestion operativa</span>
                  <span className="font-semibold">S/ 4</span>
                </div>
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-lg border-2 border-[#E31E24]/30 bg-[#E31E24]/10 p-3">
                <Info className="w-5 h-5 text-[#E31E24] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-800 font-medium">
                  ✅ Precio final sin sorpresas. Incluye recojo en distritos seleccionados de Lima.
                </p>
              </div>
            </Card>

            <Card className="mb-4 bg-white p-4 shadow-sm">
              <h3 className="text-sm mb-3 font-bold">⚡ MAS OPCIONES DE ENVIO</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 border-2 border-[#E31E24]/20 rounded-2xl hover:bg-[#E31E24]/5 cursor-pointer transition-all shadow-sm">
                  <div>
                    <p className="font-bold">🚀 Express Lima - Arequipa</p>
                    <p className="text-xs text-gray-600">Entrega prioritaria en 24-48 horas</p>
                  </div>
                  <span className="text-lg font-bold text-[#E31E24]">S/ 71</span>
                </div>
                <div className="flex justify-between items-center p-3 border-2 border-gray-200 rounded-2xl hover:bg-gray-50 cursor-pointer transition-all shadow-sm">
                  <div>
                    <p className="font-semibold">💸 Economico interprovincial</p>
                    <p className="text-xs text-gray-600">Ideal para envios no urgentes</p>
                  </div>
                  <span className="text-lg font-bold text-green-600">S/ 38</span>
                </div>
              </div>
            </Card>

            <Button
              onClick={onNext}
              className="h-12 w-full rounded-2xl bg-[#E31E24] text-base font-bold text-white shadow-lg hover:bg-[#C01A20]"
            >
              ✅ ¡CONFIRMAR ENVÍO!
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
