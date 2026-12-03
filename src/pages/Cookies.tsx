import { LegalPage } from '../components/ui/LegalPage';

export default function Cookies() {
  return <LegalPage title="Cookie policy" updated="1 December 2026" sections={[
    { h: 'No tracking cookies', p: ['This demonstration site sets no cookies and loads no tracking or advertising technology.'] },
    { h: 'Local storage', p: ['The site stores a single value in local storage, “sonvera-cookie-choice”, recording whether you accepted or rejected the cookie notice. It is used only to hide the notice on later visits.'] },
    { h: 'Changing your choice', p: ['Clear this site’s data in your browser settings to see the notice again.'] },
  ]} />;
}
