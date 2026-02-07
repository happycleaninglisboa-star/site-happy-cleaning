import { ProcessManager } from "@/components/admin/process-manager"
import { AdminPageLayout } from "@/components/admin/admin-page-layout"
import { AdminPageHeader } from "@/components/admin/admin-page-header"

export default function ProcessPage() {
  return (
    <AdminPageLayout>
      <AdminPageHeader title="Processo de Trabalho" description="Gerencie as etapas do processo de limpeza" />
      <ProcessManager />
    </AdminPageLayout>
  )
}
