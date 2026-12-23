import { ContactsHeader } from '../../features/contacts/components/ContactsHeader/ContactsHeader'
import { ContactList } from '../../features/contacts/components/ContactList/ContactList'
import { SupportSection } from '../../features/contacts/components/SupportSection/SupportSection'

import styles from '../../features/contacts/contacts.module.css'

export function Contacts() {
  return (
    <div className={styles.page}>
      <ContactsHeader />
      <ContactList />
      <SupportSection />
    </div>
  )
}
