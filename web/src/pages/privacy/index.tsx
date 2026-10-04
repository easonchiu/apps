import { Link } from 'react-router-dom';
import LegalPage from '../../components/legal-page';
import { site } from '../../site';

/** Separates optional private iCloud saves, local preferences and website support data. */
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How YSGAME Studio handles local game progress, support requests and website information."
      path="/privacy"
    >
      <p>{site.name} (“we”, “us”) provides casual games, including Piko Games, and the website <a href={site.url}>{site.url}</a>. This policy explains how information is handled when you play our games, visit our website or contact us. Features and third-party services can differ between games; the sections about ads, analytics and purchases apply only where those services are included.</p>

      <h2>1. Information in Piko Games</h2>
      <p>Piko Games can be played without creating an account with us. Your completed levels, scores, unfinished games, favorite games, tutorial progress and preferences are saved on your device.</p>
      <p>In versions that offer iCloud Sync, you can choose to connect in the game’s Settings. Progress, scores, unfinished games, tutorial completion and favorites are then also stored in your private Apple CloudKit database and synchronized with your other Apple devices using the same iCloud account. Language, sound and haptics preferences remain specific to each device. We do not send game saves to our own servers or receive your Apple Account email address or password. The app keeps an opaque iCloud account identifier on the device to prevent mixing saves from different accounts.</p>
      <p>Sync is optional and off until you connect. It requires an available iCloud account, internet access and sufficient iCloud storage. Apple operates this service under its <a href="https://www.apple.com/legal/privacy/">Privacy Policy</a> and applicable iCloud terms. You can stop syncing in the game’s Settings without deleting your local progress or the existing cloud save.</p>
      <p>The current Piko Games version does not include an advertising or third-party analytics SDK and does not collect an advertising identifier. If this changes, we will update this policy and the relevant app-store privacy disclosures before introducing the new collection, and obtain any permission required by law or the platform.</p>
      <p>Local app data may be included in backups managed by Apple or your device’s operating system, depending on your settings. Those backups are governed by the platform’s privacy practices.</p>

      <h2>2. Information from our website and support</h2>
      <ul>
        <li><strong>Feedback:</strong> When you use our feedback form, we receive your email address, the message you write and the game or app name supplied with your request. We also store the submission time and its handling status so we can respond and manage support requests.</li>
        <li><strong>Email:</strong> If you email us, we receive your email address, your message and any attachments or other information you choose to include. Please do not send passwords, payment-card details or unnecessary sensitive information.</li>
        <li><strong>Technical logs:</strong> Our website servers receive information needed to deliver and protect the site, such as your IP address, request time, requested page, response status and technical request information. We use it to operate the website, investigate errors and prevent abuse.</li>
      </ul>
      <p>Our public website does not currently use advertising cookies or third-party analytics scripts. Website hosting and security services may use cookies to protect the site and prevent abuse. Restricted administrator pages use browser local storage to keep an administrator’s sign-in token. Game images loaded from Apple’s image servers send ordinary network request information to Apple; opening app-store links or other external links also brings you under the relevant provider’s privacy policy.</p>

      <h2>3. Ads and analytics in other games</h2>
      <p>Where a game uses advertising or analytics services, those providers may receive data through their software development kits. Depending on the service and permissions, this can include an IP address, device and operating-system information, app interactions, ad views and clicks, diagnostics, and an advertising or app-instance identifier. An IP address may also be used to estimate a general location; this is different from accessing your device’s precise location.</p>
      <p>Services covered by this section, where included in a game, are:</p>
      <ul>
        <li><strong>Google AdMob:</strong> To deliver ads, measure ad performance and prevent advertising fraud. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps that use its services</a> and <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a>.</li>
        <li><strong>Firebase Analytics:</strong> To understand game usage and improve the experience, where integrated.</li>
        <li><strong>Firebase Crashlytics:</strong> To identify crashes and technical problems, where integrated. Firebase services are covered by <a href="https://firebase.google.com/support/privacy">Firebase’s privacy information</a> and Google’s Privacy Policy.</li>
      </ul>
      <p>Check the privacy information for the particular game and its app-store listing for the services it uses. Personalized advertising and tracking require the applicable consent or platform permission. Merely playing a game does not give that permission. Where an in-game consent menu is provided, you can use it to change your choices.</p>
      <p>On iOS, tracking permissions can be managed in Settings → Privacy &amp; Security → Tracking. Other devices provide their own advertising and privacy controls. Denying tracking permission does not necessarily remove ads or all data processing needed to deliver an ad.</p>

      <h2>4. Purchases</h2>
      <p>Where a game offers in-app purchases, the relevant app store processes payment. We do not receive your full payment-card details. The game may use purchase receipts or transaction information to provide purchased features, verify a purchase or restore eligible purchases. The store handles billing under its own privacy policy. This section does not mean that every game offers purchases.</p>

      <h2>5. Why we use information and when we share it</h2>
      <p>We use the information described above to provide game features, answer support requests, operate and secure our website, diagnose problems and, where applicable, deliver ads or purchased features.</p>
      <p>Service providers such as hosting and email providers process information needed to perform those tasks. Advertising and analytics providers process information only in games where their services are present. We may also disclose information when legally required or when necessary to protect people, investigate abuse or defend legal rights.</p>
      <p>We do not sell support messages or email addresses to data brokers or use them for unsolicited newsletters. In games with advertising, a provider’s use of identifiers for cross-context advertising may be treated as “sale”, “sharing” or targeted advertising under some privacy laws, even without a monetary payment. Applicable choices are described in the game’s privacy or consent information and can also be raised with us.</p>
      <p>Where European or UK data-protection law applies, we rely on the relevant lawful basis: performing a service you request, legitimate interests in responding to support and maintaining a secure service, compliance with legal obligations, or consent where required for optional tracking and advertising. You may withdraw consent without affecting processing that was lawful before withdrawal.</p>

      <h2>6. Keeping and deleting information</h2>
      <p>Local game data remains on your device until you reset it, remove app data or uninstall the app. Operating-system backups may keep a separate copy. We cannot remotely access or delete a save that exists only on your device.</p>
      <p>An iCloud save is separate from local app data: uninstalling the app or stopping sync does not automatically delete it. You can manage or delete the app’s iCloud data through Apple’s iCloud storage settings. Stop syncing on your devices first if you do not want local saves to be uploaded again. Where a progress-reset option is available, a reset while connected also clears synchronized game progress, but keeps favorites. Small version and deletion markers remain in the cloud save to prevent older devices from restoring removed progress; removing the app’s iCloud data also removes those markers.</p>
      <p>We retain support submissions while needed to handle the request and any related follow-up or dispute. Technical logs are retained for operational and security needs. Retention depends on the purpose and any applicable legal requirement; we delete or anonymize information when it is no longer needed. You can request deletion of information we hold by contacting us below. Information held independently by app stores or other providers is subject to their retention policies.</p>

      <h2>7. Your choices and rights</h2>
      <p>Depending on where you live, you may have rights to access, correct, delete or obtain a copy of your personal information, restrict or object to certain processing, withdraw consent, or opt out of sale, sharing or targeted advertising. You may also complain to your local data-protection authority. We will not discriminate against you for exercising an applicable privacy right.</p>
      <p>Send requests to <a href={`mailto:${site.email}`}>{site.email}</a>. Tell us which game or website service is involved and the email address used for the support request, if relevant. We may ask for limited information needed to verify the request; please do not send identity documents or advertising identifiers unless specifically necessary and requested. Some requests may be subject to legal exceptions.</p>

      <h2>8. Children</h2>
      <p>Our Services are intended for a general audience. App-store age ratings describe content suitability and do not replace privacy protections for children. We do not knowingly collect personal information from children under 13, or below another age requiring parental consent under applicable law, without the required parental consent.</p>
      <p>If you believe a child has provided personal information to us, contact us so we can investigate and delete it or take other steps required by law. Parents or guardians should handle support submissions and purchases for younger children.</p>

      <h2>9. Security and international processing</h2>
      <p>We use reasonable safeguards to protect information we hold, but no internet service or storage system can be guaranteed completely secure. We operate from Shanghai, China, and hosting, email, app-store and other service providers may process information in other countries. Where international-transfer rules apply, we use the safeguards required by applicable law.</p>

      <h2>10. Updates and contact</h2>
      <p>We may update this policy when our Services or data practices change. The date at the top shows the latest revision. For material changes, we will provide any additional notice or request any consent required by applicable law.</p>
      <p>For privacy questions or requests, contact {site.name}: <a href={`mailto:${site.email}`}>{site.email}</a>. You can also use our <Link to="/feedback">feedback form</Link> or find our postal address on the <Link to="/contact">contact page</Link>.</p>
    </LegalPage>
  );
}
