import { useTranslation } from 'react-i18next'
import { ContactCard } from '../ContactCard/ContactCard'
import { contacts } from '../../contacts.config'
import styles from '../../contacts.module.css'

export function ContactList() {
  const { t } = useTranslation()

  return (
    <section className={styles.section} aria-labelledby="contacts-list-title">
      <h2 id="contacts-list-title">{t('contacts.list.title')}</h2>

      <ul className={styles.contactList}>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <ContactCard contact={contact} />
          </li>
        ))}
      </ul>
    </section>
  )
}
