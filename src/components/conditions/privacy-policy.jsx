import {
  FileText,
  ShieldCheck,
  UserRound,
  Database,
  Cookie,
  CreditCard,
  Share2,
  LockKeyhole,
  UserCog,
  Mail,
} from "lucide-react";

const privacyPolicies = [
  {
    icon: FileText,
    title: "Privacy Policy",
    description:
      "This Privacy Policy explains how CodeOtt collects, uses, stores, and protects your personal information when you visit codingott.com or use our learning management platform.",
  },
  {
    icon: Database,
    title: "Information We Collect",
    description:
      "We may collect your name, email address, account details, course enrollment information, learning progress, payment transaction references, and technical information such as browser type and IP address.",
  },
  {
    icon: UserRound,
    title: "How We Use Your Information",
    description:
      "We use your information to create and manage accounts, provide course access, track learning progress, process transactions, respond to support requests, improve our platform, and maintain security.",
  },
  {
    icon: CreditCard,
    title: "Payment Information",
    description:
      "Payments may be processed through third-party payment providers. We may retain transaction references and payment status for records and support purposes. Payment information is handled according to the relevant provider's policies.",
  },
  {
    icon: Share2,
    title: "Sharing of Information",
    description:
      "We may share necessary information with trusted service providers, such as payment processors, hosting providers, and technical service partners, to operate CodeOtt. We do not sell personal information to third parties.",
  },
  {
    icon: Cookie,
    title: "Cookies and Tracking Technologies",
    description:
      "CodeOtt may use cookies and similar technologies to maintain login sessions, remember preferences, improve functionality, and understand website usage. You can manage cookies through your browser settings.",
  },
  {
    icon: LockKeyhole,
    title: "Data Security",
    description:
      "We use reasonable technical and organizational measures to protect personal information against unauthorized access, loss, misuse, or disclosure. However, no online system can guarantee absolute security.",
  },
  {
    icon: Database,
    title: "Data Retention",
    description:
      "We retain personal information for as long as reasonably necessary to provide our services, maintain business records, resolve disputes, meet legal obligations, and enforce our policies.",
  },
  {
    icon: UserCog,
    title: "Your Privacy Rights",
    description:
      "Subject to applicable law, you may request access to, correction of, or deletion of your personal information. You may also raise concerns about how your information is processed by contacting our support team.",
  },
  {
    icon: ShieldCheck,
    title: "Third-Party Services",
    description:
      "Our platform may contain links to or integrations with third-party services. Their privacy practices are governed by their own policies, and we encourage you to review those policies before sharing information with them.",
  },
  {
    icon: FileText,
    title: "Changes to This Policy",
    description:
      "CodeOtt may update this Privacy Policy to reflect changes in our services, business practices, or legal requirements. Updates will be published on this page with a revised effective date.",
  },
  {
    icon: Mail,
    title: "Contact Us",
    description:
      "If you have questions, concerns, or requests regarding your personal information, contact our privacy support team at support@codingott.com.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#F8F9FD] px-5 py-12 text-[#111827] sm:px-10 lg:px-16">
      {/* Hero Section */}
      <section className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Privacy
            <br />
            <span className="text-[#702DE8]">Policy</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-[#64748B] sm:text-2xl">
            Your privacy matters to us. Learn how we collect,
            use, and protect your personal information.
            <br className="hidden sm:block" />
            We are committed to handling your data responsibly.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Effective Date: October 26, 2026
          </p>
        </div>

        {/* Illustration */}
        <div className="flex w-full justify-center md:w-[38%]">
          <img
            src="/images/privacy-illustration.png"
            alt="Privacy and data protection illustration"
            className="h-auto w-64 object-contain sm:w-80"
          />
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="mx-auto mt-16 max-w-7xl rounded-[32px] border border-slate-100 bg-white px-6 py-8 shadow-[0_15px_50px_rgba(15,23,42,0.04)] sm:px-10 sm:py-12 lg:px-16">
        {privacyPolicies.map((item, index) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="flex gap-5 border-b border-slate-100 py-8 last:border-b-0 last:pb-0 sm:gap-8"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[24px] bg-[#F2E8FF] text-[#702DE8] sm:h-[84px] sm:w-[84px]">
                <Icon size={34} strokeWidth={2.2} />
              </div>

              <div className="flex-1">
                <h2 className="text-lg font-bold text-[#111827] sm:text-2xl">
                  {index + 1}. {item.title}
                </h2>

                <p className="mt-4 text-base leading-7 text-[#334155] sm:text-xl sm:leading-9">
                  {item.description}
                </p>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}