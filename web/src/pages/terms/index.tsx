import { Link } from 'react-router-dom';
import LegalPage from '../../components/legal-page';
import { site } from '../../site';

/** Explains the everyday rules for our casual games and website without limiting mandatory consumer rights. */
export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      description="Terms for using games and mobile applications developed or published by YSGAME Studio and our website."
      path="/terms"
    >
      <p>These Terms of Service apply to games and mobile applications developed or published by {site.name} and our website at <a href={site.url}>{site.url}</a> (together, the “Services”). By using the Services, you agree to these terms. If you do not agree, please stop using them. Our <Link to="/privacy">Privacy Policy</Link> explains how information is handled; using the Services is not, by itself, consent to optional tracking.</p>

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
      <p>Our games may save progress, scores, unfinished games, favorites and preferences on your device. Where cloud saves or synchronization are offered, the game explains how to use them, which data is synchronized and any account requirements. Platform services such as Apple iCloud are also subject to the provider’s terms.</p>
      <p>Cloud synchronization depends on your account, connection, available storage and the provider’s service. Offline changes may synchronize after you reconnect. Multi-device changes may be merged or replaced, and resets or account changes may affect existing saves. Review the game’s information before merging accounts, restoring a save or resetting progress.</p>
      <p>Deleting app or cloud data, resetting progress, uninstalling the app or changing devices may cause data loss. Stopping synchronization and deleting cloud data are separate actions. Synchronization and operating-system backups cannot guarantee recovery of every save. Check the save and recovery options available in the game you use.</p>

      <h2>4. Ads and optional purchases</h2>
      <p>Our games may be supported by advertising, optional purchases or a combination of both. Advertising formats may include banners, interstitials and rewarded videos. The available formats, providers, features and purchases depend on the game, platform, region and version. The game’s privacy information explains the relevant advertising data practices and choices.</p>
      <p>Where rewarded ads are offered, participation is optional. The game explains the reward and the requirements before you choose to watch, such as completing the video or another stated action. A reward is granted when the relevant conditions are met and completion is confirmed by the advertising service. Closing an ad early, declining required consent, a network or playback failure, or a verification failure may prevent a reward. Ad availability can vary.</p>
      <p>You can manage advertising privacy choices using the controls described in the game and our Privacy Policy. The effect of a choice on advertising and related features depends on the game’s design and applicable requirements. Any ad-removal purchase explains its scope before purchase, including whether optional rewarded ads remain available.</p>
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
