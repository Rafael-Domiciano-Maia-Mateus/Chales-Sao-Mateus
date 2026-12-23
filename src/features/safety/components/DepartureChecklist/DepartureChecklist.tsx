import { useState } from 'react'
import { ClipboardCheck, CheckCircle, RotateCcw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { departureChecklist, type ChecklistItem } from '../../safety.config'
import styles from '../../safety.module.css'

export function DepartureChecklist() {
  const { t } = useTranslation()

  const [completed, setCompleted] = useState<ChecklistItem[]>([])

  const total = departureChecklist.length

  const progress = (completed.length / total) * 100

  const isComplete = completed.length === total

  function toggleItem(item: ChecklistItem) {
    setCompleted((previous) =>
      previous.includes(item) ? previous.filter((value) => value !== item) : [...previous, item],
    )
  }

  function resetChecklist() {
    setCompleted([])
  }

  return (
    <section className={styles.checklistCard} aria-labelledby="departure-checklist-title">
      <div className={styles.cardHeader}>
        <div className={styles.checklistIcon}>
          <ClipboardCheck size={28} aria-hidden="true" />
        </div>

        <h2 id="departure-checklist-title">{t('safety.checklist.title')}</h2>
      </div>

      <p>{t('safety.checklist.description')}</p>

      <div className={styles.progressInfo}>
        <span>{t('safety.checklist.progress')}</span>

        <strong>
          {completed.length}/{total}
        </strong>
      </div>

      <progress
        className={styles.progressBar}
        value={progress}
        max={100}
        aria-label={t('safety.checklist.progress')}
      />

      <ul className={styles.checklistItems}>
        {departureChecklist.map((item) => {
          const checked = completed.includes(item)

          return (
            <li key={item}>
              <label className={styles.checklistItem} data-completed={checked}>
                <input type="checkbox" checked={checked} onChange={() => toggleItem(item)} />

                <span>{t(`safety.checklist.items.${item}`)}</span>
              </label>
            </li>
          )
        })}
      </ul>

      <div role="status" aria-live="polite">
        {isComplete && (
          <div className={styles.successNotice}>
            <CheckCircle size={22} aria-hidden="true" />

            <span>{t('safety.checklist.success')}</span>
          </div>
        )}
      </div>

      <button
        type="button"
        className={styles.resetButton}
        onClick={resetChecklist}
        disabled={completed.length === 0}
      >
        <RotateCcw size={18} aria-hidden="true" />

        {t('safety.checklist.reset')}
      </button>
    </section>
  )
}
