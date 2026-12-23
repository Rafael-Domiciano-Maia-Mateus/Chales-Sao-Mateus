import { HeroSection } from '../../features/home/components/HeroSection/HeroSection'
import { QuickAccessSection } from '../../features/home/components/QuickAccessSection/QuickAccessSection'
import { DestinationBanner } from '../../features/home/components/DestinationBanner/DestinationBanner'
import { ImportantInformationSection } from '../../features/home/components/ImportantInformationSection/ImportantInformationSection'
import { WelcomeSection } from '../../features/home/components/WelcomeSection/WelcomeSection'
import { SocialLinksSection } from '../../features/home/components/SocialLinksSection/SocialLinksSection'
export function Home() {
  return (
    <>
      <HeroSection />
      <QuickAccessSection />
      <DestinationBanner />
      <ImportantInformationSection />
      <WelcomeSection />
      <SocialLinksSection />
    </>
  )
}
