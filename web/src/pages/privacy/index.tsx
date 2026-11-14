import { Link } from 'react-router-dom';
import LegalPage from '../../components/legal-page';
import { site } from '../../site';

/** Describes privacy practices across our games, applications and website. */
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="Privacy practices for YSGAME Studio games, applications and website, including saves, advertising, analytics and privacy choices."
      path="/privacy"
    >
      <p>This Privacy Policy applies to games and mobile applications developed or published by {site.name} (“we”, “us”) and our website at <a href={site.url}>{site.url}</a> (together, the “Services”). It explains how information is handled when you use our Services or contact us. The information processed depends on the particular game, platform, version, region and features you use. The game’s privacy notice, settings and app-store disclosures identify the features and services used in that game.</p>

      <h2>1. Game data and saves</h2>
      <p>Our games may store completed levels, scores, unfinished games, favorites, tutorial progress and preferences on your device. The categories saved and the available reset or deletion controls depend on the game. Local app data may also be included in backups managed by your operating system or platform, according to your device settings.</p>
      <p>Where a game offers cloud saves or synchronization, its in-game information explains which data is synchronized, the service provider, account requirements and available controls. These features may use a platform account and depend on internet access, available storage and the provider’s services.</p>
      <p>Games that offer optional iCloud Sync may store progress, scores, unfinished games, tutorial completion and favorites in your private Apple CloudKit database and synchronize them with devices using the same iCloud account. Device preferences may remain local. An opaque account identifier may be kept on the device to keep different accounts’ saves separate. Apple operates iCloud under its <a href="https://www.apple.com/legal/privacy/">Privacy Policy</a> and applicable iCloud terms. You can manage cloud data through the game’s available controls and the platform’s storage settings.</p>

      <h2>2. Information from our website and support</h2>
      <ul>
        <li><strong>Feedback:</strong> When you use our feedback form, we receive your email address, the message you write and the game or app name supplied with your request. We also store the submission time and its handling status so we can respond and manage support requests.</li>
        <li><strong>Email:</strong> If you email us, we receive your email address, your message and any attachments or other information you choose to include. Please do not send passwords, payment-card details or unnecessary sensitive information.</li>
        <li><strong>Technical logs:</strong> Our website servers receive information needed to deliver and protect the site, such as your IP address, request time, requested page, response status and technical request information. We use it to operate the website, investigate errors and prevent abuse.</li>
      </ul>
      <p>Our public website does not currently use advertising cookies or third-party analytics scripts. Website hosting and security services may use cookies to protect the site and prevent abuse. Restricted administrator pages use browser local storage to keep an administrator’s sign-in token. Game images loaded from Apple’s image servers send ordinary network request information to Apple; opening app-store links or other external links also brings you under the relevant provider’s privacy policy.</p>

      <h2>3. Ads and analytics in our games</h2>
      <p>Where a game uses advertising or analytics services, those providers may receive data through their software development kits. Depending on the service and permissions, this can include an IP address, device and operating-system information, app interactions, ad views and clicks, diagnostics, and an advertising or app-instance identifier. An IP address may also be used to estimate a general location; this is different from accessing your device’s precise location.</p>
      <p>Our games may display banner, interstitial or rewarded video ads, depending on their design. Rewards and the conditions for receiving them are explained in the game. Contextual ads may use information needed to deliver, measure and protect the advertising service. Personalized advertising and cross-app tracking are used only where enabled for the particular game and after any required consent or platform authorization.</p>
      <p>We obtain required privacy choices before starting SDK initialization or data processing that depends on those choices. You can change or withdraw consent through the privacy or consent controls provided in the game, or contact us using the details below. Declining or withdrawing optional consent may limit features that depend on that processing, such as rewarded ads. The game explains the effect of your choice. Withdrawal stops future consent-based processing under our control. Requests already sent to a provider may finish, and processing completed lawfully before withdrawal remains subject to the applicable retention rules.</p>
      <p>The following providers are used across our games where their services are integrated. The particular game’s privacy information identifies which providers apply:</p>
      <ul>
        <li><strong>TradPlus SDK (上海世全网络科技有限公司):</strong> Provides advertising mediation, ad delivery, performance measurement, service reliability and fraud prevention where integrated. Depending on the service, it may process device and operating-system details, IP addresses, device or app identifiers such as IDFV, app information and diagnostics, and ad interactions. See the <a href="https://www.tradplusad.com/privacy-policy/privacy/20251014/zh">TradPlus SDK Privacy Policy</a>.</li>
        <li><strong>Unity Ads, provided by Unity Technologies and its affiliates:</strong> Provides ads, including rewarded video ads, performance measurement and fraud prevention where integrated. It may process device and network information, IP addresses, device or app identifiers, diagnostics and ad interactions. See Unity’s <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Game Player and App User Privacy Policy</a>.</li>
        <li><strong>Google AdMob:</strong> To deliver ads, measure ad performance and prevent advertising fraud. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps that use its services</a> and <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a>.</li>
        <li><strong>Firebase Analytics:</strong> To understand game usage and improve the experience, where integrated.</li>
        <li><strong>Firebase Crashlytics:</strong> To identify crashes and technical problems, where integrated. Firebase services are covered by <a href="https://firebase.google.com/support/privacy">Firebase’s privacy information</a> and Google’s Privacy Policy.</li>
      </ul>
      <p>On iOS, tracking permissions can be managed in Settings → Privacy &amp; Security → Tracking. Other platforms provide their own advertising and privacy controls. A choice about tracking or personalized advertising can still allow contextual ads and the processing needed to provide them, where permitted by law and the permissions you have given.</p>

      <h2>4. Purchases</h2>
      <p>Where a game offers in-app purchases, the relevant app store processes payment. We do not receive your full payment-card details. The game may use purchase receipts or transaction information to provide purchased features, verify a purchase or restore eligible purchases. The store handles billing under its own privacy policy. This section does not mean that every game offers purchases.</p>

      <h2>5. Why we use information and when we share it</h2>
      <p>We use the information described above to provide game features, answer support requests, operate and secure our website, diagnose problems and, where applicable, deliver ads or purchased features.</p>
      <p>Service providers such as hosting and email providers process information needed to perform those tasks. Advertising and analytics providers process information only in games where their services are present. We may also disclose information when legally required or when necessary to protect people, investigate abuse or defend legal rights.</p>
      <p>We do not sell support messages or email addresses to data brokers or use them for unsolicited newsletters. In games with advertising, a provider’s use of identifiers for cross-context advertising may be treated as “sale”, “sharing” or targeted advertising under some privacy laws, even without a monetary payment. Applicable choices are described in the game’s privacy or consent information and can also be raised with us.</p>
      <p>Where European or UK data-protection law applies, we rely on the relevant lawful basis: performing a service you request, legitimate interests in responding to support and maintaining a secure service, compliance with legal obligations, or consent where required for optional tracking and advertising. You may withdraw consent without affecting processing that was lawful before withdrawal.</p>

      <h2>6. Keeping and deleting information</h2>
      <p>Local game data remains on your device until you reset it, remove app data or uninstall the app. Operating-system backups may keep a separate copy. We cannot remotely access or delete a save that exists only on your device.</p>
      <p>Cloud saves and platform backups are managed separately from local app data. To delete them, use the game’s available deletion controls or the platform’s cloud-storage settings. Stop synchronization on your devices before deleting cloud data if you want to prevent local copies from uploading again. The effect of a reset on progress, favorites and other saved data depends on the game. Where synchronization is used, small version or deletion records may be retained to prevent older devices from restoring data you removed.</p>
      <p>We retain support submissions while needed to handle the request and any related follow-up or dispute. Technical logs are retained for operational and security needs. Retention depends on the purpose and any applicable legal requirement; we delete or anonymize information when it is no longer needed. You can request deletion of information we hold by contacting us below. Information held independently by app stores or other providers is subject to their retention policies.</p>

      <h2>7. Your choices and rights</h2>
      <p>Depending on where you live, you may have rights to access, correct, delete or obtain a copy of your personal information, restrict or object to certain processing, withdraw consent, or opt out of sale, sharing or targeted advertising. You may also complain to your local data-protection authority. We will not discriminate against you for exercising an applicable privacy right.</p>
      <p>Send requests to <a href={`mailto:${site.email}`}>{site.email}</a>. Tell us which game or website service is involved and the email address used for the support request, if relevant. We may ask for limited information needed to verify the request; please do not send identity documents or advertising identifiers unless specifically necessary and requested. Some requests may be subject to legal exceptions.</p>

      <h2>8. Children</h2>
      <p>The intended audience and age suitability are described in each game’s app-store listing and in-game information. We apply the children’s privacy protections required for the game and region. We do not knowingly collect personal information from children under 13, or below another age requiring parental consent under applicable law, without the required parental consent.</p>
      <p>If you believe a child has provided personal information to us, contact us so we can investigate and delete it or take other steps required by law. Parents or guardians should handle support submissions and purchases for younger children.</p>

      <h2>9. Security and international processing</h2>
      <p>We use reasonable safeguards to protect information we hold, but no internet service or storage system can be guaranteed completely secure. We operate from Shanghai, China, and hosting, email, app-store and other service providers may process information in other countries. Where international-transfer rules apply, we use the safeguards required by applicable law.</p>

      <h2>10. Updates and contact</h2>
      <p>We may update this policy when our Services or data practices change. The date at the top shows the latest revision. For material changes, we will provide any additional notice or request any consent required by applicable law.</p>
      <p>For privacy questions or requests, contact {site.name}: <a href={`mailto:${site.email}`}>{site.email}</a>. You can also use our <Link to="/feedback">feedback form</Link> or find our postal address on the <Link to="/contact">contact page</Link>.</p>
    </LegalPage>
  );
}
