import { CreditCard, Smartphone, Wallet, Lock, BadgeCheck } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { useState } from 'react';

interface PaymentScreenProps {
  onNext: () => void;
}

export function PaymentScreen({ onNext }: PaymentScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div className="flex h-full flex-col bg-[linear-gradient(180deg,#eef9fb_0%,#d8eef3_100%)]">
      <div className="bg-[#E31E24] px-5 pt-5 pb-6 text-white">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="inline-flex rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
          Pago optimizado
          </div>
          <div className="rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-white/90">Paso 3 de 4</div>
        </div>
        <h2 className="mb-1 text-[1.9rem] font-bold">💳 PAGO SUPER FACIL</h2>
        <p className="text-sm leading-6 text-white/90">Confirma tu envio con metodos populares en Peru y feedback inmediato.</p>
      </div>

      <div className="flex-1 overflow-auto px-5 pb-5 pt-4">
        <Card className="mb-4 border-2 border-[#E31E24]/30 bg-white p-4 shadow-[0_18px_35px_rgba(227,30,36,0.14)]">
          <div className="mb-3 flex items-center justify-between border-b-2 border-dashed pb-3">
            <span className="font-bold text-gray-800">💰 TOTAL A PAGAR</span>
            <div>
              <span className="text-[1.75rem] text-[#E31E24] font-bold">S/ 49</span>
            </div>
          </div>

          <div className="text-sm text-gray-700 pt-3 space-y-1">
            <p className="flex items-center gap-2">✅ Envio estandar 2-4 dias</p>
            <p className="flex items-center gap-2">✅ Seguro incluido</p>
            <p className="flex items-center gap-2">✅ Recojo gratis en distritos habilitados</p>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
            <BadgeCheck className="h-4 w-4 text-emerald-600" />
            Pago protegido y confirmacion inmediata en la app.
          </div>
        </Card>

        <Card className="mb-4 bg-white p-4 shadow-sm">
          <h3 className="mb-4 font-bold text-gray-800">🔒 ELIGE CÓMO PAGAR</h3>

          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="space-y-3">
              <div className={`flex items-center space-x-3 rounded-2xl border p-2.5 cursor-pointer transition shadow-sm ${paymentMethod === 'card' ? 'border-[#E31E24]/40 bg-[#E31E24]/5' : 'hover:bg-gray-50'}`}>
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                  <CreditCard className="w-5 h-5 text-gray-600" />
                  <span>Tarjeta de crédito/débito</span>
                </Label>
              </div>

              <div className={`flex items-center space-x-3 rounded-2xl border p-2.5 cursor-pointer transition shadow-sm ${paymentMethod === 'wallet' ? 'border-[#E31E24]/40 bg-[#E31E24]/5' : 'hover:bg-gray-50'}`}>
                <RadioGroupItem value="wallet" id="wallet" />
                <Label htmlFor="wallet" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Wallet className="w-5 h-5 text-gray-600" />
                  <span>Yape o Plin</span>
                </Label>
              </div>

              <div className={`flex items-center space-x-3 rounded-2xl border p-2.5 cursor-pointer transition shadow-sm ${paymentMethod === 'transfer' ? 'border-[#E31E24]/40 bg-[#E31E24]/5' : 'hover:bg-gray-50'}`}>
                <RadioGroupItem value="transfer" id="transfer" />
                <Label htmlFor="transfer" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Smartphone className="w-5 h-5 text-gray-600" />
                  <span>Transferencia bancaria</span>
                </Label>
              </div>
            </div>
          </RadioGroup>
        </Card>

        {paymentMethod === 'card' && (
          <Card className="bg-white p-4 shadow-sm">
            <div className="space-y-3">
              <div>
                <Label htmlFor="card-number">Número de tarjeta</Label>
                <Input
                  id="card-number"
                  placeholder="4111 1111 1111 1111"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="card-name">Nombre en la tarjeta</Label>
                <Input
                  id="card-name"
                  placeholder="Como aparece en la tarjeta"
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="expiry">Vencimiento</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/AA"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    type="password"
                    maxLength={3}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border-2 border-green-300">
                <Lock className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-800 font-medium">
                  🔐 Pago protegido con autenticacion segura y cifrado SSL.
                </p>
              </div>
            </div>
          </Card>
        )}

        {paymentMethod === 'wallet' && (
          <Card className="bg-white p-4 shadow-sm">
            <div className="py-2 text-center">
              <Wallet className="w-12 h-12 mx-auto mb-3 text-fuchsia-600" />
              <h4 className="text-sm mb-2 font-bold">Pago con Yape o Plin</h4>
              <p className="text-xs text-gray-600 mb-4">
                Escanea el QR o copia el numero asociado para confirmar en segundos.
              </p>
              <div className="text-xs text-left bg-gray-50 p-3 rounded-xl space-y-1">
                <p>• Validacion instantanea del pago</p>
                <p>• Compatible con billeteras peruanas mas usadas</p>
                <p>• Confirmacion por app y correo</p>
              </div>
            </div>
          </Card>
        )}

        {paymentMethod === 'transfer' && (
          <Card className="bg-white p-4 shadow-sm">
            <div className="py-2 text-center">
              <Smartphone className="w-12 h-12 mx-auto mb-3 text-blue-600" />
              <h4 className="text-sm mb-2 font-bold">Transferencia BCP o Interbank</h4>
              <p className="text-xs text-gray-600 mb-4">
                Paga desde tu banca movil y recibe confirmacion inmediata.
              </p>
              <div className="text-xs text-left bg-gray-50 p-3 rounded-xl space-y-1">
                <p>• Confirmación inmediata</p>
                <p>• Compatible con principales bancos del Peru</p>
                <p>• Datos de transferencia por email y SMS</p>
              </div>
            </div>
          </Card>
        )}
      </div>

      <div className="shrink-0 border-t bg-white p-5 shadow-lg">
        <Button
          onClick={onNext}
          className="h-12 w-full rounded-2xl bg-[#E31E24] text-base font-bold text-white shadow-lg hover:bg-[#C01A20]"
        >
          {paymentMethod === 'card' ? '💳 ¡PAGAR S/ 49!' : '✅ ¡CONFIRMAR PAGO!'}
        </Button>
      </div>
    </div>
  );
}
