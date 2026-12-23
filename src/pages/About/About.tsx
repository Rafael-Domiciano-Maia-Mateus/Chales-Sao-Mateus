import { ChaletsHero } from '../../features/chalets/components/ChaletsHero/ChaletsHero'
import { ChaletsAccommodation } from '../../features/chalets/components/ChaletsAccommodation/ChaletsAccommodation'
import { ChaletsAmenities } from '../../features/chalets/components/ChaletsAmenities/ChaletsAmenities'
import { ChaletsGallery } from '../../features/chalets/components/ChaletsGallery/ChaletsGallery'
import { ChaletsSupport } from '../../features/chalets/components/ChaletsSupport/ChaletsSupport'

import styles from '../../features/chalets/chalets.module.css'

export function About() {
  return (
    <div className={styles.page}>
      <ChaletsHero />
      <ChaletsAccommodation />
      <ChaletsAmenities />
      <ChaletsGallery />
      <ChaletsSupport />
    </div>
  )
}

export default About
