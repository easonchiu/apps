import { Link } from 'react-router-dom';
import LegalPage from '../../components/legal-page';
import { site } from '../../site';

/** Explains the everyday rules for our casual games and website without limiting mandatory consumer rights. */
export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      description="Terms for using YSGAME Studio games, including Piko Games, and our website."
      path="/terms"
    >
      <p>These Terms of Service apply to the games provided by {site.name}, including Piko Games, and our website at <a href={site.url}>{site.url}</a> (together, the “Services”). By using the Services, you agree to these terms. If you do not agree, please stop using them. Our <Link to="/privacy">Privacy Policy</Link> explains how information is handled; using the Services is not, by itself, consent to optional tracking.</p>

      <h2>1. Playing our games</h2>
      <p>Our games are for personal entertainment. Please follow the age rating and requirements shown in the relevant app store. If you are below the age at which you can agree to these terms in your country, a parent or guardian should review them with you and approve your use. Purchases by minors require permission from a parent or guardian.</p>
      <p>We grant you a limited, non-exclusive, non-transferable right to install and use our games for personal, non-commercial purposes, subject to these terms and the applicable app-store rules. You do not acquire ownership of the games or their content.</p>

      <h2>2. Fair and safe use</h2>
      <p>Please do not:</p>
      <ul>
        <li>Use the Services for unlawful activity, send abusive feedback, or submit someone else’s private information without permission.</li>
        <li>Disrupt the Services, bypass security or payment systems, or use automated tools to abuse our website.</li>
        <li>Copy, sell or redistribute our games, artwork or other protected content without permission.</li>
        <li>Modify or reverse-engineer the games except where applicable law expressly permits it.</li>
      </ul>

      <h2>3. Progress and settings</h2>
      <p>Piko Games saves progress, unfinished games, favorites and settings on your device. In versions that offer iCloud Sync, you may also connect to Apple’s iCloud service to synchronize progress and favorites across devices. No separate account with us is required; your Apple Account and Apple’s terms apply to iCloud. Language, sound and haptics settings remain specific to each device.</p>
      <p>Cloud sync depends on your account, connection, available storage and Apple’s service. Changes made offline are saved locally and can sync after you reconnect. Multi-device changes may be merged; resets and newer saved-game changes can replace older progress. When you change iCloud accounts, the game asks whether to merge device progress or restore that account’s save. Restoring replaces the device’s progress. Stopping sync does not erase an existing cloud save.</p>
      <p>Deleting app or iCloud data, resetting progress, uninstalling the app or changing devices may cause data loss. Sync and operating-system backups are not a guarantee that every save can be recovered. Review the game’s sync status before relying on another device to continue playing.</p>
      <p>Other games may handle saves differently. Check the features available in the game you are using. We cannot retrieve saves that exist only on your device.</p>

      <h2>4. Ads and optional purchases</h2>
      <p>Some games may show ads or offer optional purchases. Only features actually offered in a particular game apply to you. Where rewarded ads are available, the game explains the reward and the conditions for receiving it. Ad availability may vary.</p>
      <p>Where in-app purchases are offered, the price and what you receive are shown before you confirm. Payments are processed by the relevant app store under its terms. Refund requests should be made through that store or as required by applicable law. Where a purchase is eligible for restoration, use the game’s restore option or contact us for help. We do not promise that every type of purchase can be restored.</p>

      <h2>5. Our content and your feedback</h2>
      <p>The games, designs, artwork, music, text and code belong to us or their respective licensors and are protected by intellectual-property laws.</p>
      <p>You keep any rights you have in feedback you submit. You allow us to use that feedback to respond to you, fix problems and improve the Services, without an obligation to pay for suggestions. We handle personal information in feedback according to our Privacy Policy.</p>

      <h2>6. Third-party services</h2>
      <p>App stores, advertisements and external links may lead to services operated by other providers. Their own terms and privacy policies apply when you use them. A link or advertisement is not an endorsement of the provider or its products.</p>

      <h2>7. Updates and availability</h2>
      <p>We may update games, correct errors or change available features. The Services may sometimes be unavailable for maintenance or reasons beyond our control. We do not guarantee that every game will remain available indefinitely or work on every device. Changes affecting paid features will be handled in accordance with applicable law and app-store rules.</p>
      <p>We may restrict access to our website or online features when reasonably necessary to address a serious breach of these terms, unlawful activity or a security risk. You can stop using the Services at any time.</p>

      <h2>8. Your legal rights</h2>
      <p>We aim to provide enjoyable, reliable games, but cannot promise that the Services will always be uninterrupted or free of errors. To the extent permitted by law, we do not provide warranties beyond those stated in these terms or required by law.</p>
      <p>Nothing in these terms excludes or limits liability that cannot legally be excluded or limited, including liability for fraud, intentional misconduct or other protections provided by mandatory consumer law. Your statutory rights, including any rights to refunds or remedies, remain unaffected.</p>
      <p>If a dispute arises, please contact us so we can try to resolve it. These terms do not remove your right to contact a regulator or seek a remedy in a court available to you under applicable law.</p>

      <h2>9. Changes to these terms</h2>
      <p>We may revise these terms as the Services change. The updated version and date will appear on this page. For material changes, we will provide additional notice where required by law. Changes do not remove rights that have already arisen, and any consent required by law will be requested separately.</p>

      <h2>10. Contact us</h2>
      <p>For questions about these terms, contact {site.name} at <a href={`mailto:${site.email}`}>{site.email}</a> or use our <Link to="/feedback">feedback form</Link>.</p>
    </LegalPage>
  );
}
