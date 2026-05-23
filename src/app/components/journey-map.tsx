import { Card } from './ui/card';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BellRing,
  Building2,
  Ear,
  Eye,
  Fingerprint,
  LayoutGrid,
  MapPinned,
  MessagesSquare,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
  UserRound,
  Volume2,
} from 'lucide-react';

type Stage = {
  step: string;
  title: string;
  subtitle: string;
  action: string;
  needA: string;
  needB: string;
  touchpoint: string;
  feeling: string;
  quote: string;
  tone: string;
  critical?: boolean;
};

const stages: Stage[] = [
  {
    step: '1. INICIO',
    title: 'Home',
    subtitle: 'Inicio del proceso de tracking',
    action:
      'Abre la app de Shalom desde su celular y busca rapidamente donde validar el estado de su envio.',
    needA: 'Rapidez para ubicar la opcion correcta',
    needB: 'Confianza desde la primera pantalla',
    touchpoint: 'Pantalla principal de la app',
    feeling: '🙂',
    quote: 'Necesito saber donde esta mi paquete rapido.',
    tone: 'bg-cyan-50 border-cyan-200',
  },
  {
    step: '2. ACCESO',
    title: 'Busqueda de tracking',
    subtitle: 'Entrada al modulo de seguimiento',
    action:
      'Explora el menu o usa un acceso directo para encontrar Seguimiento o Tracking sin perderse en opciones secundarias.',
    needA: 'Navegacion intuitiva y clara',
    needB: 'Ruta visible para usuarios con poca habilidad digital',
    touchpoint: 'Menu de navegacion y accesos directos',
    feeling: '😐',
    quote: 'Donde esta la opcion de seguimiento?',
    tone: 'bg-sky-50 border-sky-200',
  },
  {
    step: '3. INGRESO',
    title: 'Codigo de envio',
    subtitle: 'Validacion del dato de consulta',
    action:
      'Ingresa el codigo manualmente o por voz y confirma la busqueda esperando que el sistema detecte errores de forma amable.',
    needA: 'Ingreso simple, visible y sin errores',
    needB: 'Soporte de voz, lectura y alto contraste',
    touchpoint: 'Formulario de ingreso del codigo',
    feeling: '😯',
    quote: 'Espero no equivocarme con el codigo.',
    tone: 'bg-teal-50 border-teal-200',
  },
  {
    step: '4. CONSULTA',
    title: 'Resultado de tracking',
    subtitle: 'Visualizacion del estado',
    action:
      'Observa el estado del paquete, la ubicacion actual, la fecha estimada y la trazabilidad general del envio.',
    needA: 'Informacion actualizada y facil de leer',
    needB: 'Estado en tiempo real y multimodal',
    touchpoint: 'Pantalla de resultados y mapa de estado',
    feeling: '😰',
    quote: 'Ya llego mi paquete o sigue en ruta?',
    tone: 'bg-amber-50 border-amber-200',
  },
  {
    step: '5. INTERPRETACION',
    title: 'Comprension del estado',
    subtitle: 'Analisis de la informacion',
    action:
      'Interpreta si el pedido esta en agencia, en camino o listo para recojo, evitando tecnicismos y ambiguedad operacional.',
    needA: 'Lenguaje claro y sin jerga logistica',
    needB: 'Senales simples para decidir que hacer',
    touchpoint: 'Bloque informativo, audio guiado y ayuda contextual',
    feeling: '😕',
    quote: 'No entiendo si ya puedo ir a recogerlo.',
    tone: 'bg-orange-50 border-orange-200',
  },
  {
    step: '6. DECISION',
    title: 'Toma de decision',
    subtitle: 'Accion posterior a la consulta',
    action:
      'Decide si debe ir a la agencia, esperar una nueva actualizacion o contactar soporte segun la urgencia del pedido.',
    needA: 'Claridad para actuar de inmediato',
    needB: 'Certeza sobre disponibilidad y tiempos',
    touchpoint: 'Info de ubicacion, horario y soporte directo',
    feeling: '😣',
    quote: 'Tengo que ir pero no se si ya esta disponible.',
    tone: 'bg-rose-50 border-rose-200',
    critical: true,
  },
  {
    step: '7. SEGUIMIENTO',
    title: 'Continuidad del estado',
    subtitle: 'Consulta posterior y notificaciones',
    action:
      'Regresa mas tarde a la app o espera notificaciones automaticas por WhatsApp o SMS para validar si hubo cambios.',
    needA: 'Actualizaciones automaticas y oportunas',
    needB: 'Menor necesidad de revisar manualmente',
    touchpoint: 'Notificaciones push, WhatsApp, SMS y pantalla tracking',
    feeling: '😟',
    quote: 'Por que tengo que revisar esto constantemente?',
    tone: 'bg-fuchsia-50 border-fuchsia-200',
    critical: true,
  },
];

const contextCards = [
  {
    title: 'Empresa',
    icon: Building2,
    content:
      'Shalom Empresarial S.A.C. lidera el transporte de carga y encomiendas en Peru con mas de 25 anos de trayectoria, cobertura en los 24 departamentos y una red superior a 200 agencias.',
  },
  {
    title: 'Proceso Analizado',
    icon: LayoutGrid,
    content:
      'Gestion de Trazabilidad y Consulta de Estado de Mercancia. Es el punto de contacto digital mas critico entre Shalom y el cliente final.',
  },
  {
    title: 'Proposito UX',
    icon: Target,
    content:
      'Transformar el tracking en una experiencia accesible, multimodal e inclusiva para usuarios con barreras visuales o baja familiaridad tecnologica.',
  },
  {
    title: 'Canales Actuales',
    icon: Smartphone,
    content:
      'Web de tracking, App Shalom y atencion automatizada por WhatsApp. El reto es unificarlos en una experiencia clara y sin barreras.',
  },
];

const organizationalAlignment = [
  'Reduce saturacion en ventanillas y llamadas al permitir autogestion del tracking.',
  'Fortalece reputacion de marca al ofrecer transparencia para todo tipo de usuario.',
  'Alinea el servicio con inclusion, responsabilidad social y accesibilidad digital.',
  'Mejora la precision percibida del servicio con estados claros y notificaciones proactivas.',
];

const accessibilityDrivers = [
  {
    title: 'Comandos de voz',
    icon: Volume2,
    text: 'Permiten buscar y consultar el estado sin depender por completo de la interfaz visual.',
  },
  {
    title: 'Alto contraste',
    icon: Eye,
    text: 'Mejora legibilidad para usuarios con vision reducida o cansancio visual.',
  },
  {
    title: 'Lectura simplificada',
    icon: Ear,
    text: 'Convierte estados tecnicos en mensajes claros, breves y accionables.',
  },
  {
    title: 'Notificaciones proactivas',
    icon: BellRing,
    text: 'Evitan consultas repetidas y reducen incertidumbre durante la espera.',
  },
];

const painPoints = [
  'La opcion de tracking puede no ser visible de inmediato dentro del home o menu.',
  'El ingreso manual del codigo es vulnerable a errores y frustra a usuarios con baja vision.',
  'Los estados logisticos pueden resultar ambiguos si usan lenguaje interno de la operacion.',
  'La decision posterior a la consulta sigue cargando incertidumbre sobre disponibilidad real.',
  'La experiencia obliga a revisar varias veces el estado si no existen alertas automaticas.',
];

const opportunities = [
  'Habilitar accesos directos a tracking desde home, menu y WhatsApp con jerarquia visual clara.',
  'Agregar validacion asistida del codigo, comandos de voz y lectura automatica del resultado.',
  'Traducir estados logisticos a mensajes simples como En ruta, En agencia, Listo para recoger.',
  'Integrar mapa de estado, horarios, agencia sugerida y canal de ayuda contextual inmediato.',
  'Activar notificaciones push, WhatsApp y SMS para cambios clave del envio.',
];

export function JourneyMap() {
  return (
    <div className="h-full overflow-auto bg-[linear-gradient(180deg,#fff8f8_0%,#eef8fb_48%,#f7fbfc_100%)] p-6">
      <div className="mx-auto max-w-[1700px] space-y-6">
        <section className="grid gap-4 xl:grid-cols-[1.45fr_0.9fr]">
          <Card className="overflow-hidden border-0 bg-[linear-gradient(135deg,#9b111e_0%,#e31e24_58%,#ff8f96_100%)] text-white shadow-[0_26px_80px_rgba(155,17,30,0.28)]">
            <div className="grid gap-6 p-7 lg:grid-cols-[1.25fr_0.75fr] lg:p-8">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                  User Journey Map
                </div>
                <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
                  Tracking App Inclusivo para Shalom Peru
                </h1>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-white/86 md:text-base">
                  Este journey map aborda el proceso de trazabilidad universal del envio: desde que el usuario abre la app,
                  busca la opcion de seguimiento, consulta el estado, interpreta la informacion y decide si debe actuar.
                  El foco es convertir una herramienta visual en una experiencia accesible, multimodal y clara.
                </p>

                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  {contextCards.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.title} className="rounded-3xl border border-white/14 bg-white/10 p-4 backdrop-blur-sm">
                        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12">
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/78">{item.title}</p>
                        <p className="mt-2 text-sm leading-6 text-white/88">{item.content}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/14 bg-black/10 p-5 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Persona principal</p>
                <div className="mt-4 flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12">
                    <UserRound className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold">Rosa Huaman</p>
                    <p className="text-sm text-white/80">47 anos · Emprendedora textil · Lima</p>
                  </div>
                </div>
                <div className="mt-5 space-y-3 text-sm text-white/88">
                  <p>
                    <span className="font-semibold text-white">Necesidad:</span> validar rapidamente el estado real de sus encomiendas para coordinar entregas con sus clientes.
                  </p>
                  <p>
                    <span className="font-semibold text-white">Limitacion:</span> fatiga visual y dificultad para interpretar interfaces saturadas o mensajes tecnicos.
                  </p>
                  <p>
                    <span className="font-semibold text-white">Expectativa:</span> recibir estados claros, accionables y compatibles con voz, alto contraste y notificaciones.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="border-[#e7d9da] bg-white/85 p-6 shadow-lg backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Alineamiento organizacional</p>
            <div className="mt-4 space-y-3">
              {organizationalAlignment.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                  <BadgeCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#E31E24]" />
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Resultado esperado</p>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Un tracking inclusivo que reduzca incertidumbre, eleve autonomia del usuario y convierta cada consulta en una experiencia comprensible,
                confiable y accesible para toda la poblacion.
              </p>
            </div>
          </Card>
        </section>

        <section className="rounded-[30px] border border-white/75 bg-white/80 p-5 shadow-xl backdrop-blur-sm md:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Jornada del usuario</p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-900">Mapa profesional del proceso de tracking multimodal</h2>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-xs font-medium text-slate-600">
              7 etapas criticas del tracking inclusivo
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="min-w-[1760px] rounded-[28px] border border-slate-200 bg-white shadow-sm">
              <div className="grid grid-cols-[220px_repeat(7,minmax(220px,1fr))]">
                <div className="border-b border-r border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Journey Steps</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Secuencia de la experiencia del usuario al rastrear un envio.</p>
                </div>

                {stages.map((stage) => (
                  <div key={stage.step} className={`border-b border-r border-slate-200 p-4 ${stage.tone}`}>
                    <p className="text-sm font-bold text-slate-900">{stage.step}</p>
                    <p className="mt-1 text-base font-semibold text-slate-900">{stage.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-500">{stage.subtitle}</p>
                    {stage.critical && (
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#E31E24]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E31E24]">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Pain Point Critico
                      </div>
                    )}
                  </div>
                ))}

                <div className="border-b border-r border-slate-200 bg-slate-50 p-5">
                  <p className="text-lg font-semibold text-slate-900">Acciones</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Que hace el usuario y que informacion busca durante la consulta.</p>
                </div>
                {stages.map((stage) => (
                  <div key={`${stage.step}-action`} className="border-b border-r border-slate-200 p-4 align-top">
                    <p className="text-sm leading-6 text-slate-700">{stage.action}</p>
                  </div>
                ))}

                <div className="border-b border-r border-slate-200 bg-slate-50 p-5">
                  <p className="text-lg font-semibold text-slate-900">Necesidades</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Que necesita conseguir o evitar para sentirse en control.</p>
                </div>
                {stages.map((stage) => (
                  <div key={`${stage.step}-needs`} className="border-b border-r border-slate-200 p-4">
                    <div className="space-y-3">
                      <div className="rounded-2xl bg-[#7fe0dc]/35 p-3 text-sm font-medium text-slate-800 shadow-sm">{stage.needA}</div>
                      <div className="rounded-2xl bg-[#7fe0dc]/35 p-3 text-sm font-medium text-slate-800 shadow-sm">{stage.needB}</div>
                    </div>
                  </div>
                ))}

                <div className="border-b border-r border-slate-200 bg-slate-50 p-5">
                  <p className="text-lg font-semibold text-slate-900">Touchpoints</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Con que interfaz, canal o artefacto interactua.</p>
                </div>
                {stages.map((stage) => (
                  <div key={`${stage.step}-touchpoint`} className="border-b border-r border-slate-200 p-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                      <p className="text-sm leading-6 text-slate-700">{stage.touchpoint}</p>
                    </div>
                  </div>
                ))}

                <div className="border-r border-slate-200 bg-slate-50 p-5">
                  <p className="text-lg font-semibold text-slate-900">Sentimientos</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Como se siente el usuario y que verbaliza en cada etapa.</p>
                </div>
                {stages.map((stage) => (
                  <div key={`${stage.step}-feel`} className="border-r border-slate-200 p-4">
                    <div className="flex h-full flex-col items-center justify-between gap-4 rounded-3xl bg-[#fffaf6] p-4 text-center">
                      <div className="text-3xl">{stage.feeling}</div>
                      <p className="text-sm italic leading-6 text-[#8c3a1a]">"{stage.quote}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <Card className="border-[#d6e5ea] bg-white/85 p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E31E24]/10 text-[#E31E24]">
                <Fingerprint className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Drivers de accesibilidad</p>
                <h2 className="text-xl font-semibold text-slate-900">Elementos clave para trazabilidad universal</h2>
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {accessibilityDrivers.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#E31E24] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="border-[#d7ecdf] bg-[#f7fdfa] p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Search className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">Hallazgos y mejoras</p>
                <h2 className="text-xl font-semibold text-slate-900">Pain points y oportunidades UX</h2>
              </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-rose-600">Pain points</p>
                <div className="space-y-3">
                  {painPoints.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-rose-100 bg-white p-4">
                      <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-rose-700" />
                      <p className="text-sm leading-6 text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">Oportunidades</p>
                <div className="space-y-3">
                  {opportunities.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-white p-4">
                      <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-emerald-700" />
                      <p className="text-sm leading-6 text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <MessagesSquare className="mt-1 h-5 w-5 flex-shrink-0 text-[#E31E24]" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Conclusion UX</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    El mayor valor del redisenio no esta solo en mostrar donde esta el paquete, sino en traducir el estado logistico a una decision clara,
                    accesible y accionable para cualquier ciudadano peruano.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="border-[#d6e5ea] bg-white/85 p-5 shadow-sm lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E31E24]/10 text-[#E31E24]">
                <MapPinned className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Alcance del punto 7</p>
                <h2 className="text-xl font-semibold text-slate-900">Entregable profesional para tu curso de UX</h2>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <p>
                Este journey map ya no se enfoca en el envio completo, sino en el proceso critico correcto: la jornada de tracking inclusivo.
                Eso lo alinea con la documentacion institucional, los objetivos organizacionales y el proceso de trazabilidad universal que describiste.
              </p>
              <p>
                La estructura cubre lo que normalmente se espera en una entrega academica profesional: alcance, persona, objetivos, etapas, acciones,
                necesidades, touchpoints, emociones, pain points y oportunidades de mejora con base en el contexto real de la empresa.
              </p>
            </div>
          </Card>

          <Card className="border-[#d7ecdf] bg-[#f4fbf6] p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">Valor academico</p>
                <h2 className="text-xl font-semibold text-slate-900">Por que se ve profesional</h2>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              <p>Usa terminologia de negocio, relaciona UX con estrategia organizacional y explica el impacto del proceso en operacion, inclusion y reputacion.</p>
              <p>La matriz visual permite defender el analisis frente al docente porque conecta problema, experiencia y mejora con evidencia clara.</p>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
