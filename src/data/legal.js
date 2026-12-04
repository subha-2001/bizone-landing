// Legal pages. A section is either a plain heading (placeholder, text still to come)
// or { heading, body: [paragraphs] } with full text.
// Have the company's legal adviser review this text before relying on it.

const CO = "Reciprocal Ventures Private Ltd.";
const EMAIL = "info@thereciprocalsolutions.com";

export const LEGAL = {
  terms: {
    title: "Terms & Conditions",
    path: "terms",
    updated: "to be set at launch",
    sections: ["Introduction and acceptance of terms", `About BizOne and ${CO}`, "Subscription: plans, billing cycle, renewal and cancellation", "Demo and trial, if offered", "Data migration, onboarding and training services", "Customer data: ownership, security and backups", "WhatsApp alerts and communication", "AI features: how suggestions are generated", "Acceptable use", "Service availability and support", "Intellectual property", "Limitation of liability", "Termination and data export on exit", "Changes to these terms", "Governing law and jurisdiction (India)", "Contact details"],
  },
  privacy: {
    title: "Privacy Policy",
    path: "privacy-policy",
    updated: "4 December 2026",
    intro: `This Privacy Policy explains how ${CO} ("we", "us"), the company behind BizOne, collects and uses personal information when you visit thebizone.com, fill in an enquiry form on this website, or respond to our advertisements on Facebook, Instagram or WhatsApp.`,
    sections: [
      {
        heading: "Who we are",
        body: [
          `BizOne is a business management platform offered by ${CO}, India. For any privacy question, contact us at ${EMAIL} or +91 97915 97993.`,
        ],
      },
      {
        heading: "What information we collect",
        body: [
          "When you book a call or send an enquiry, through a form on this website or a Facebook / Instagram lead form, we collect the details you give us: your name, mobile or WhatsApp number, business name, email address (optional), city, the software or method you use today, your type of business, your preferred time to call and any message you write.",
          "We also record basic technical details that come with the enquiry: the date and time, the page or advertisement you came from, and campaign tags in the web address (for example utm_source). We do not collect payment details, passwords or government ID numbers through these forms.",
        ],
      },
      {
        heading: "How we use your information",
        body: [
          "We use your information only to respond to your enquiry: to call you or message you on WhatsApp, to arrange a demo or consultation, to understand your current setup so we can plan data migration and training, and to send you information about BizOne that you asked for.",
          "We also use enquiry details in summary form to understand which of our advertisements work best. We do not sell your personal information.",
        ],
      },
      {
        heading: "Calls, WhatsApp and email",
        body: [
          "By submitting a form you agree that our team may contact you by phone call, WhatsApp or email about your enquiry. You can ask us to stop contacting you at any time by replying STOP on WhatsApp or writing to " + EMAIL + ".",
        ],
      },
      {
        heading: "Where your information is stored",
        body: [
          "Website enquiries are saved in a Google Sheet in our Google account, and a notification email is sent to our sales inbox. Enquiries from Facebook / Instagram lead forms are held in our Meta Business account. Access is limited to our team members who handle enquiries.",
        ],
      },
      {
        heading: "Sharing with service providers",
        body: [
          "We use trusted service providers to run this website and our communication: website hosting, Google (Sheets and email) and Meta (Facebook, Instagram and WhatsApp). They process information on our behalf under their own security and privacy terms. We do not share your information with anyone else unless the law requires it.",
        ],
      },
      {
        heading: "Cookies and analytics",
        body: [
          "This website does not use advertising or tracking cookies. It loads fonts from Google Fonts, which may receive your device's IP address. If you reach us through a Facebook or Instagram advertisement, Meta's own privacy policy applies to your use of those platforms.",
        ],
      },
      {
        heading: "How long we keep information",
        body: [
          "We keep enquiry details for as long as needed to respond to you and follow up, and for up to 24 months afterwards, unless you become a customer (in which case your customer agreement applies) or ask us to delete them sooner.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          `Under India's Digital Personal Data Protection Act, 2023, you can ask us to access, correct, update or delete your personal information, or withdraw your consent to being contacted. Write to ${EMAIL} and we will respond within a reasonable time.`,
        ],
      },
      {
        heading: "Security",
        body: [
          "We protect your information with access-controlled accounts and secure (HTTPS) connections. No method of storing or sending data online is completely secure, but we take reasonable steps to keep your information safe.",
        ],
      },
      {
        heading: "Children",
        body: ["BizOne is a service for businesses. We do not knowingly collect information from anyone under 18."],
      },
      {
        heading: "Changes to this policy",
        body: ["We may update this policy from time to time. The latest version is always on this page, with the date it was last updated."],
      },
      {
        heading: "Contact and grievances",
        body: [
          `${CO} · Email: ${EMAIL} · Phone: +91 97915 97993 · Website: thereciprocalsolutions.com. If you have a complaint about how we handle your information, write to us and we will address it promptly.`,
        ],
      },
    ],
  },
};
