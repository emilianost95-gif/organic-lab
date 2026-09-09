import { Card, CardBody, CardTitle } from '@/components/ui/Card';
import { PageHeader } from '@/components/layout/PageHeader';

const TECH = [
  { name: 'React 18', why: 'Interfaz por componentes reutilizables' },
  { name: 'TypeScript', why: 'Cada dato químico tiene un tipo definido' },
  { name: 'Vite', why: 'Compila la app a archivos estáticos' },
  { name: 'Tailwind CSS', why: 'Diseño responsive consistente' },
  { name: 'SVG propio', why: 'Dibujo de las estructuras moleculares' },
  { name: 'localStorage', why: 'Guarda el progreso sin cuentas de usuario' },
];

export function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Acerca del proyecto"
        title="Organic Lab"
        description="Una aplicación web para aprender química orgánica explorando, no memorizando."
      />

      <div className="space-y-6">
        <Card>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-400">Proyecto</dt>
              <dd className="mt-1 text-sm text-slate-200">
                Organic Lab — Explorador Interactivo de Química Orgánica
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-slate-400">Asignatura</dt>
              <dd className="mt-1 text-sm text-slate-200">
                Ciencias Naturales / Química Orgánica
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-wider text-slate-400">Objetivo</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-200">
                Usar tecnología para facilitar el aprendizaje de conceptos de química orgánica
                mediante visualización, interacción y evaluación.
              </dd>
            </div>
          </dl>
        </Card>

        <Card>
          <CardTitle>¿Por qué desarrollé esta aplicación?</CardTitle>
          <CardBody>
            La química orgánica se enseña con estructuras dibujadas en la pizarra que quedan
            quietas. Pero una molécula no es un dibujo: es una estructura con reglas. Esta
            aplicación fue desarrollada como una alternativa interactiva al aprendizaje
            tradicional, utilizando herramientas digitales para visualizar conceptos que
            normalmente resultan abstractos.
          </CardBody>
          <CardBody>
            La diferencia está en que acá el estudiante puede equivocarse y entender por qué: si
            intenta darle cinco enlaces a un carbono, la aplicación no dice sólo &laquo;error&raquo;,
            explica que el carbono forma exactamente cuatro enlaces y muestra dónde se pasó.
          </CardBody>
        </Card>

        <Card>
          <CardTitle>Tecnologías utilizadas</CardTitle>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {TECH.map((item) => (
              <li key={item.name} className="rounded-xl border border-white/10 bg-lab-800/50 p-3">
                <p className="text-sm font-medium text-white">{item.name}</p>
                <p className="mt-0.5 text-xs text-slate-400">{item.why}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardTitle>Privacidad</CardTitle>
          <CardBody>
            La aplicación no pide ni guarda datos personales. No hay cuentas de usuario, ni
            nombres, ni notas. El progreso se guarda únicamente en el navegador del dispositivo y
            se puede borrar desde la sección &laquo;Mi progreso&raquo;.
          </CardBody>
        </Card>

        <Card>
          <CardTitle>Funciona sin internet</CardTitle>
          <CardBody>
            Todo el contenido educativo, las moléculas y las preguntas están guardados dentro de la
            propia aplicación. Una vez cargada, funciona con la conexión apagada.
          </CardBody>
        </Card>
      </div>
    </>
  );
}
