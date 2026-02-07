import { LeadsManager } from "@/components/admin/leads-manager"
import { AdminPageLayout } from "@/components/admin/admin-page-layout"
import { AdminPageHeader } from "@/components/admin/admin-page-header"

export default function LeadsPage() {
  return (
    <AdminPageLayout maxWidth="7xl">
      <AdminPageHeader title="Leads" description="Visualize e gerencie os contatos recebidos" />
      <LeadsManager />
    </AdminPageLayout>
  )
}
