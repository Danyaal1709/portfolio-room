import { contacts } from '../../content/portfolio'
import { isObjectViewpoint, isPersonalObject, personalObjects } from '../../content/personalObjects'
import { useNavigation } from '../navigation/NavigationContext'
import { ContentDialog } from './ContentDialog'

export function Panels() {
  const { state, dispatch } = useNavigation()
  const close = () => dispatch({ type: 'CLOSE_PANEL' })
  if (isPersonalObject(state.panel)) {
    const id = state.panel
    const { title, text } = personalObjects[id]
    return (
      <ContentDialog title={title} variant={id === 'cloud' ? 'desk-object' : 'personal'} objectView={isObjectViewpoint(state.viewpoint)} onClose={close}>
        <p>{text}</p>
      </ContentDialog>
    )
  }
  if (state.panel !== 'contact') return null

  return (
    <ContentDialog title="Laten we kennismaken" eyebrow="Contact" onClose={close}>
      <div className="contact-list">
        {contacts.email && <a className="contact-row contact-row--active" href={contacts.email.href}>
          <strong>E-mail</strong>
          <span>{contacts.email.label}</span>
        </a>}
        {contacts.phone && <a className="contact-row contact-row--active" href={contacts.phone.href}>
          <strong>Telefoon</strong>
          <span>{contacts.phone.label}</span>
        </a>}
        {contacts.linkedin && <a className="contact-row contact-row--active" href={contacts.linkedin.href} target="_blank" rel="noopener noreferrer">
          <span>{contacts.linkedin.label}</span>
          <strong>Open LinkedIn</strong>
        </a>}
        {contacts.cv && <a className="contact-row contact-row--active" href={contacts.cv.href} download={contacts.cv.filename}>
          <strong>{contacts.cv.label}</strong>
        </a>}
        {Object.keys(contacts).length === 0 && <p>Deze voorbeeldweergave bevat geen contactgegevens.</p>}
      </div>
    </ContentDialog>
  )
}
