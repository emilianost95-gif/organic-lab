import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <>
      <PageHeader
        eyebrow="Error 404"
        title="Esta sección no existe"
        description="Puede que el enlace esté mal escrito o que la sección todavía no esté construida."
      />
      <ButtonLink to="/">Volver al inicio</ButtonLink>
    </>
  );
}
