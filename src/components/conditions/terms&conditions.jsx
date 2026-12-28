
const TermsConditions = () => {
  const sections = [
    {
      title: "Terms and Conditions",
      content:
        "These Terms and Conditions govern your use of codingott.com and its services. By accessing or using our website, you agree to be bound by these terms.",
    },
    {
      title: "User Accounts",
      content:
        "Users must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for all activities performed through your account.",
    },
    {
      title: "Courses and Learning Content",
      content:
        "CodeOtt provides online courses, video tutorials, educational materials, and other learning resources. Course access depends on the course purchased and its applicable access conditions.",
    },
    {
      title: "Payments and Refunds",
      content:
        "Course prices will be displayed before purchase. Users must complete payment through the available payment methods to access paid courses. Refunds and cancellations are subject to our Refund and Cancellation Policy.",
    },
    {
      title: "Intellectual Property",
      content:
        "All course videos, tutorials, documents, logos, designs, and other educational materials are owned by CodeOtt or their respective owners. Copying, distributing, recording, or reselling protected content without authorization is prohibited.",
    },
    {
      title: "Acceptable Use",
      content:
        "Users must not misuse the platform, attempt unauthorized access, share paid course content without permission, upload harmful content, or engage in illegal activities.",
    },
    {
      title: "Course Access and Availability",
      content:
        "CodeOtt aims to provide reliable access to its services. However, temporary interruptions may occur due to maintenance, technical issues, or circumstances beyond our reasonable control.",
    },
    {
      title: "Educational Disclaimer",
      content:
        "Our courses are intended to support learning and skill development. CodeOtt does not guarantee employment, specific examination results, or particular career outcomes after completing a course.",
    },
    {
      title: "Privacy Policy",
      content:
        "We may collect and process user information to manage accounts, provide courses, process payments, and improve our services. Personal information is handled according to our Privacy Policy and applicable laws.",
    },
    {
      title: "Limitation of Liability",
      content:
        "To the extent permitted by applicable law, CodeOtt is not responsible for indirect losses arising from the use of our website or learning materials. Nothing in these terms excludes liability that cannot legally be excluded.",
    },
    {
      title: "Suspension and Termination",
      content:
        "CodeOtt reserves the right to restrict or terminate access to accounts that violate these terms, engage in fraudulent activities, or misuse the platform, subject to applicable law.",
    },
    {
      title: "Changes to These Terms",
      content:
        "CodeOtt may update these Terms and Conditions when necessary. Updated terms will be published on this page with a revised effective date.",
    },
    {
      title: "Governing Law",
      content:
        "These Terms and Conditions are governed by the applicable laws of India. Any disputes will be handled by the competent courts or legally authorized forums in accordance with applicable law.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAF7F0] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-10 text-center">
          <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
            CODEOTT • LEGAL
          </span>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Please read these terms carefully before using CodeOtt.
            They explain your rights, responsibilities, and the rules
            for using our learning platform.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Website:{" "}
            <a
              href="https://codingott.com"
              className="font-medium text-blue-600 hover:underline"
            >
              codingott.com
            </a>
          </p>
        </header>

        {/* Terms Content */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
          <div className="mb-8 border-b border-slate-200 pb-6">
            <h2 className="text-xl font-semibold text-slate-900">
              Welcome to CodeOtt
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              These terms govern your use of our website and services.
              By using codingott.com, you agree to these terms.
            </p>
          </div>

          <div className="space-y-8">
            {sections.map((section, index) => (
              <section
                key={section.title}
                className="flex items-start gap-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
                    {section.content}
                  </p>
                </div>
              </section>
            ))}
          </div>

          {/* Contact Section */}
          <section className="mt-10 rounded-xl bg-slate-50 p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                <i className="ri-customer-service-2-line text-xl" />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Contact Us
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  If you have any questions regarding these Terms and
                  Conditions, please contact our support team.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Website
                </p>
                <a
                  href="https://codingott.com"
                  className="mt-2 inline-block break-all font-medium text-blue-600 hover:underline"
                >
                  https://codingott.com
                </a>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Email
                </p>
                <p className="mt-2 text-sm font-medium text-slate-700">
                  Your Support Email
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 sm:col-span-2">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Business Address
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  Your Business Address
                </p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="mt-8 border-t border-slate-200 pt-6 text-center">
            <p className="text-sm text-slate-500">
              Thank you for choosing{" "}
              <span className="font-semibold text-slate-800">CodeOtt</span>
              {" "}for your learning journey.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
};

export default TermsConditions;
