import {
  FileText,
  ShieldCheck,
  CreditCard,
  RotateCcw,
  Clock,
  XCircle,
  AlertCircle,
  Mail,
} from "lucide-react";

const refundPolicies = [
  {
    icon: FileText,
    title: "Refund and Cancellation Policy",
    description:
      "This policy explains the conditions under which refunds and cancellations are handled for courses and services purchased through codingott.com.",
  },
  {
    icon: CreditCard,
    title: "Course Payments",
    description:
      "All course prices are displayed before checkout. Users should verify their selected course and payment details before completing a purchase.",
  },
  {
    icon: ShieldCheck,
    title: "Refund Eligibility",
    description:
      "Refund requests may be considered for duplicate payments, accidental duplicate purchases, or successful payments where course access cannot be provided due to unresolved technical issues.",
  },
  {
    icon: XCircle,
    title: "Non-Refundable Purchases",
    description:
      "Refunds may not be available for changes of mind, dissatisfaction after consuming course content, or failure to complete a course due to personal circumstances, subject to applicable law.",
  },
  {
    icon: RotateCcw,
    title: "Cancellation Policy",
    description:
      "Users may contact CodeOtt to request cancellation. Approval depends on the purchase circumstances, course access status, applicable policy, and mandatory legal requirements.",
  },
  {
    icon: FileText,
    title: "How to Request a Refund",
    description:
      "Contact our support team with your registered email address, course name, transaction ID, payment date, and reason for requesting a refund.",
  },
  {
    icon: Clock,
    title: "Refund Processing Time",
    description:
      "Approved refunds will be initiated through the applicable payment method. The time required for the amount to appear in your account depends on your bank or payment provider.",
  },
  {
    icon: AlertCircle,
    title: "Unauthorized Transactions",
    description:
      "If you notice an unauthorized transaction, contact CodeOtt support promptly and notify your bank or payment provider where appropriate.",
  },
  {
    icon: ShieldCheck,
    title: "Policy Updates",
    description:
      "CodeOtt may update this policy when necessary. Changes will be published on this page and will remain subject to applicable laws and consumer rights.",
  },
  {
    icon: Mail,
    title: "Contact Us",
    description:
      "For refund requests, cancellations, or payment-related questions, contact us at support@codingott.com.",
  },
];

export default function RefundPolicy() {
  return (
    <main className="min-h-screen bg-[#F8F9FD] px-5 py-12 text-[#111827] sm:px-10 lg:px-16">
      {/* Hero Section */}
      <section className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Refund and
            <br />
            <span className="text-[#702DE8]">Cancellation Policy</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-[#64748B] sm:text-2xl">
            Learn about our refund eligibility, cancellation process,
            and payment policies.
            <br className="hidden sm:block" />
            We aim to make your CodeOtt experience transparent and fair.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Effective Date: October 26, 2026
          </p>
        </div>

        {/* Illustration */}
        <div className="flex w-full justify-center md:w-[38%]">
          <img
            src="/images/refund-illustration.png"
            alt="Refund and Cancellation Policy illustration"
            className="h-auto w-64 object-contain sm:w-80"
          />
        </div>
      </section>

      {/* Refund Policy Content */}
      <section className="mx-auto mt-16 max-w-7xl rounded-[32px] border border-slate-100 bg-white px-6 py-8 shadow-[0_15px_50px_rgba(15,23,42,0.04)] sm:px-10 sm:py-12 lg:px-16">
        {refundPolicies.map((item, index) => {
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
