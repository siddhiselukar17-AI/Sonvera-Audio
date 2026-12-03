import { LegalPage } from '../components/ui/LegalPage';

export default function Privacy() {
  return <LegalPage title="Privacy policy" updated="1 December 2026" sections={[
    { h: 'Who we are', p: ['Sonvera Audio is a fictional brand created for a demonstration website. There is no company behind it and no real customer data is collected.'] },
    { h: 'Forms on this site', p: ['The contact form, the newsletter form, the warranty registration form and the configurator all run entirely in your browser. They check what you type and then show a confirmation. Nothing is sent to a server and nothing is stored.'] },
    { h: 'What is stored in your browser', p: ['The only item stored is your answer to the cookie notice, in your browser’s local storage, so the notice does not appear again. You can clear it at any time in your browser settings.'] },
    { h: 'Third parties', p: ['This site loads no analytics, advertising or tracking scripts. Fonts are served from the same site.'] },
    { h: 'Your rights', p: ['Because no personal data is collected, there is nothing to access, correct or delete. If this site is ever connected to real services, this policy will be updated first.'] },
  ]} />;
}
