import { useTranslation } from 'react-i18next'
import { business } from '../../../../config/business.config'
import { SectionHeading } from '../../../../components/ui/SectionHeading/SectionHeading'
import { Instagram, MessageCircle } from 'lucide-react'
import { ExternalLinkCard } from '../../../../components/ui/ExternalLinkCard/ExternalLinkCard'
import s from '../../home.module.css'
export function SocialLinksSection() {
  const { t } = useTranslation()
  return (
    <section aria-labelledby="connect">
      <SectionHeading id="connect" title={t('home.connect')} />
      <div className={s.links}>
        <ExternalLinkCard href={business.instagram.url} label="Instagram" icon={Instagram} />
        <ExternalLinkCard href={business.phone.whatsapp} label="WhatsApp" icon={MessageCircle} />
      </div>
    </section>
  )
}
