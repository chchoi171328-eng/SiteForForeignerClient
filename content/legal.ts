// Legal document content (single source of truth) for /privacy, /terms, /disclaimer.
//
// The privacy notice applies to the English site and its own analytics property.
// Terms of Use is standard website boilerplate and is flagged for attorney review
// (see `needsReview`). Contact details come from CONTACT_INFO so they never drift.

import { CONTACT_INFO } from '@/constants'

export type LegalSection = {
  heading?: string
  paragraphs?: string[]
  bullets?: string[]
  links?: { label: string; href: string }[]
}

export type LegalDocument = {
  slug: string
  title: string
  metaDescription: string
  /** Shown as an effective/last-updated placeholder until the firm sets a date. */
  effectiveDate?: string
  /** When true, the page shows a visible "pending attorney review" notice. */
  needsReview?: boolean
  intro: string
  sections: LegalSection[]
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    effectiveDate: 'December 15, 2026',
    metaDescription:
      'How SOL & LUNA Law Firm handles consultation requests, analytics, advertising data and international transfers on www.lsfp.co.kr.',
    intro:
      'This policy covers the English website of SOL & LUNA Law Firm (법무법인 명). Analytics and ad measurement can run when you visit, before you submit a request and without a separate prompt. We have turned off automatic contact matching for ads. You can call us directly at +82 31 658 6100 instead of using the form.',
    sections: [
      {
        heading: '1. What we ask for and why',
        paragraphs: [
          'We use the information you submit with your consent to review your request, check for possible conflicts of interest, reply and arrange a consultation. The email we receive includes your acknowledgment of the fee and your consent to the handling of your request.',
          'You can decline to provide the required information or withhold consent. In that case, we cannot accept a request through the form. Please leave out government ID numbers, passwords, original evidence and unnecessary information about other people.',
        ],
        bullets: [
          'Required for all requests — your name, email address, a brief description of the matter, your preferred consultation method and how you would like us to contact you.',
          'Phone number — required for a phone or video consultation, or if you ask us to call you. Otherwise it is optional. If you ask for a call, you can suggest a time.',
          'If you email us directly, we receive your sender address and the contents of your message.',
        ],
      },
      {
        heading: '2. What happens when you visit',
        paragraphs: [
          'Your browser connects to our hosting, analytics and advertising services. Depending on the service, they may process your IP address, approximate location, visit time, pages and referring URLs, ad click and cookie identifiers, device type, operating system, browser and screen size. Our hosting provider uses request and error logs to operate and secure the site.',
          'Google Analytics 4 measures page visits, use of the topic menu, form starts, successful requests and clicks on phone, email, map and other links. We use individual public page paths to measure visits, active engagement time and which pages lead to consultation requests. On a successful request we record the preceding internal page path when available, or the form page itself. These paths may indicate a legal topic. Our analytics events omit free-text queries and URL fragments but may include ad click identifiers. Our menu and form events omit your selected topic and consultation method. A phone link click does not tell us whether a call took place.',
          'The site also uses a Google Ads tag to measure how visits lead to requests. Our code reports a consultation conversion after the email service accepts the request. When you open a page, the shared Google tag can separately send Google Ads its actual web address, which may indicate a legal topic. This can happen even if you do not use the form or an advertising campaign is paused.',
        ],
      },
      {
        heading: '3. Contact details and Google Ads',
        paragraphs: [
          'We disabled the Google tag feature that automatically detects contact information for ad matching. Before this change, Google Ads could receive a hashed version of your email address. Turning the feature off does not erase data already sent.',
          'Our consultation and phone click events do not include your name, phone number, email address or description of the matter. The form still sends your request to our office through the delivery services listed below.',
          'We instruct our Google tag to disable ad personalization, including remarketing. Google can still use cookies and similar identifiers to measure visits and attribute a request to an ad click. You can find controls below.',
        ],
        links: [
          { label: 'How Google handles conversion data', href: 'https://support.google.com/adspolicy/answer/9755941?hl=en' },
          { label: 'How Google uses data from partner sites', href: 'https://policies.google.com/technologies/partner-sites?hl=en' },
        ],
      },
      {
        heading: '4. Providers and international transfers',
        paragraphs: [
          'Our website and mail services send information over encrypted internet connections. Some providers process data in the United States. When you submit the form, your browser sends the request to EmailJS for delivery to the firm.',
        ],
        bullets: [
          'Vercel Inc. (United States) hosts the site and processes connection and device information as pages load. It keeps operational and security records for the periods needed to provide and protect the service. Contact privacy@vercel.com.',
          'EmailJS Pte. Ltd. (processing in the United States) receives the form information listed in section 1 when you submit. Where delivery history is enabled, its published plans provide for 7 or 30 days of history. The message travels through the firm’s mail services, including Gmail (Google LLC, United States) and NAVER Mail (NAVER Corporation, South Korea).',
          'Google LLC (United States) receives the visit, interaction and advertising data described in sections 2 and 3 when you browse or interact with the site. Loading the embedded office map also sends connection details such as your IP address and browser information to Google Maps. Google applies service-specific retention periods to its advertising and map records.',
        ],
        links: [
          { label: 'Vercel privacy notice', href: 'https://vercel.com/legal/privacy-notice' },
          { label: 'EmailJS privacy policy', href: 'https://www.emailjs.com/legal/privacy-policy/' },
          { label: 'Contact EmailJS', href: 'https://www.emailjs.com/contact-us/' },
          { label: 'Google privacy inquiries', href: 'https://support.google.com/policies/troubleshooter/7575787?hl=en' },
          { label: 'NAVER Privacy Center', href: 'https://privacy.naver.com/' },
        ],
      },
      {
        heading: '5. Your choices about transfers',
        paragraphs: [
          'Article 28-8(1)(3)(a) of Korea’s Personal Information Protection Act can apply to overseas processing or storage necessary to enter into or perform a contract for the consultation you request. That ground does not cover advertising. Transfers for advertising require a separate lawful basis, such as separate consent. We disclose personal information to third parties only within the scope permitted by law.',
          'If you do not want your request transmitted overseas through the form, please call us directly. We cannot process an online request without the delivery services above. Browser settings can limit some tracking but cannot prevent all connection data from reaching a provider when you load a page.',
        ],
      },
      {
        heading: '6. How long information is kept',
        paragraphs: [
          'We keep consultation requests for one year from collection and then destroy them without delay. If the law requires longer retention, we keep only the required records separately for the statutory period. If you engage us, separate arrangements apply to your case file.',
          'For this English site, Google Analytics is set to retain event data for 2 months and user data for 14 months. New activity resets the retention period for the relevant user. Aggregated reports can remain available longer. These settings do not determine how long we keep your email.',
          'We review records due for deletion, securely delete electronic files and shred or otherwise securely destroy paper copies. We use measures such as encrypted transmission and access controls to protect information.',
        ],
      },
      {
        heading: '7. Cookies and advertising choices',
        paragraphs: [
          'Cookies are small pieces of data stored by your browser. They can distinguish visits and help link an ad click to a later consultation request. For example, the standard lifetime of the Google Analytics _ga cookie is two years.',
          'You can block or delete cookies in your browser’s privacy settings. This may affect some site features and measurement. Turning off personalized ads can still leave basic analytics and conversion measurement active. Contact us about data already sent.',
        ],
        links: [
          { label: 'Google Analytics opt-out tool', href: 'https://tools.google.com/dlpage/gaoptout?hl=en' },
          { label: 'Google My Ad Center', href: 'https://myadcenter.google.com/' },
          { label: 'Google cookie lifetimes', href: 'https://policies.google.com/technologies/cookies?hl=en' },
          { label: 'Google data retention', href: 'https://policies.google.com/technologies/retention?hl=en' },
        ],
      },
      {
        heading: '8. Your rights and how to contact us',
        paragraphs: [
          'You or your legal or authorized representative may request access, correction, deletion or restriction of processing, withdraw consent or raise a concern. We will verify identity or authority and respond in accordance with Korean law. Please do not send identity documents or case evidence with your initial privacy inquiry.',
          'Contact the Administration Team at SOL & LUNA Law Firm. Our office is at 5F, SJ Plaza, 1029-1 Pyeongnam-ro, Pyeongtaek-si, Gyeonggi-do, South Korea.',
          'We publish changes and the effective date on this page. This revision explains how we measure engagement and consultation requests by page. Automatic contact matching and ad personalization remain off. The Korean website has its own form and retention terms.',
        ],
        links: [
          { label: CONTACT_INFO.EMAIL, href: `mailto:${CONTACT_INFO.EMAIL}` },
          { label: '+82 31 658 6100', href: 'tel:+82316586100' },
          { label: 'Korean website privacy policy', href: `${CONTACT_INFO.KOREAN_SITE}/privacy` },
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    metaDescription:
      'The terms governing your use of the SOL & LUNA Law Firm website.',
    needsReview: true,
    intro:
      'These Terms of Use govern your access to and use of the SOL & LUNA Law Firm website. By using this website, you agree to these terms.',
    sections: [
      {
        heading: '1. Use of This Website',
        paragraphs: [
          'This website is provided for general informational purposes. You agree to use it only for lawful purposes and not in any way that could damage, disable, or impair the website.',
        ],
      },
      {
        heading: '2. No Legal Advice',
        paragraphs: [
          'The content on this website is general information and does not constitute legal advice. Using this website does not create an attorney–client relationship. See our Disclaimer for details.',
        ],
      },
      {
        heading: '3. Intellectual Property',
        paragraphs: [
          'The content, layout, and design of this website are the property of SOL & LUNA Law Firm unless otherwise stated, and may not be reproduced without permission.',
        ],
      },
      {
        heading: '4. External Links',
        paragraphs: [
          'This website may link to third-party websites. We are not responsible for the content or practices of those websites.',
        ],
      },
      {
        heading: '5. Changes to These Terms',
        paragraphs: [
          'We may update these Terms of Use from time to time. Continued use of the website after changes are posted constitutes acceptance of the revised terms.',
        ],
      },
      {
        heading: '6. Governing Law',
        paragraphs: [
          'These Terms of Use are governed by the laws of the Republic of Korea.',
        ],
      },
      {
        heading: '7. Contact',
        paragraphs: [
          `For questions about these Terms of Use, contact us at ${CONTACT_INFO.EMAIL} or ${CONTACT_INFO.PHONE}.`,
        ],
      },
    ],
  },
  {
    slug: 'disclaimer',
    title: 'Legal Disclaimer',
    metaDescription:
      'Legal disclaimer for the SOL & LUNA Law Firm website — general information only, no attorney–client relationship, and no guarantee of results.',
    intro: 'Please read this disclaimer carefully before using the services of SOL & LUNA Law Firm.',
    sections: [
      {
        heading: '1. No Attorney-Client Relationship',
        paragraphs: [
          'The information provided on this website and through initial consultations does not create an attorney-client relationship. An attorney-client relationship is established only through a formal engagement agreement signed by both parties.',
        ],
      },
      {
        heading: '2. General Information Only',
        paragraphs: [
          'The content on this website is for general informational purposes only and should not be construed as legal advice. Every legal situation is unique, and information provided may not be applicable to your specific circumstances.',
        ],
      },
      {
        heading: '3. No Guarantee of Results',
        paragraphs: [
          'Prior results do not guarantee a similar outcome. The outcome of any legal matter depends on many factors unique to each case. We cannot and do not guarantee specific results.',
        ],
      },
      {
        heading: '4. Jurisdictional Limitations',
        paragraphs: [
          'Our legal services are provided in accordance with Korean law. We primarily serve clients in Korea and matters governed by Korean jurisdiction. International or cross-border legal matters may require coordination with attorneys in other jurisdictions.',
        ],
      },
      {
        heading: '5. Website Accuracy',
        paragraphs: [
          'While we strive to keep the information on this website current and accurate, we make no representations or warranties of any kind about the completeness, accuracy, or reliability of the information.',
        ],
      },
      {
        heading: '6. Limitation of Liability',
        paragraphs: [
          'SOL & LUNA Law Firm shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of this website or our services.',
        ],
      },
      {
        heading: '7. Contact for Legal Advice',
        paragraphs: [
          `For specific legal advice tailored to your situation, please contact us for a consultation at ${CONTACT_INFO.PHONE} or ${CONTACT_INFO.EMAIL}.`,
        ],
      },
    ],
  },
]

export function getLegalDocument(slug: string): LegalDocument | undefined {
  return LEGAL_DOCUMENTS.find((doc) => doc.slug === slug)
}
