import { SiteSettingsForm } from "@/components/admin/site-settings-form"
import { AdminPageLayout } from "@/components/admin/admin-page-layout"
import { AdminPageHeader } from "@/components/admin/admin-page-header"

export default function SiteSettingsPage() {
  return (
    <AdminPageLayout>
      <AdminPageHeader title="Configurações do Site" description="Gerencie as informações básicas do seu site" />
      <SiteSettingsForm />
    </AdminPageLayout>
  )
}
