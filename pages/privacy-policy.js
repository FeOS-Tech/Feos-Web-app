import Head from "next/head";
import Image from "next/image";
import React from "react";
import HeroBG from "../public/Privacy Policy.png";

const sections = [
  {
    title: "1. Introduction",
    content: (
      <>
        <p>
          FeOS Technologies Pvt. Ltd. ("FeOS," "we," "our," or "us") is committed to
          protecting your privacy. This Privacy Policy explains how we collect, use,
          disclose, and safeguard your information when you visit our website{" "}
          <strong>www.feostech.com</strong> or engage with our services, including IT
          Consultation, Software Development, Training, and related offerings.
        </p>
        <p className="mt-3">
          Please read this policy carefully. If you disagree with its terms, please
          discontinue use of the website.
        </p>
      </>
    ),
  },
  {
    title: "2. Information We Collect",
    content: (
      <>
        <h3 className="font-semibold text-feosBlack mt-4 mb-2">
          2.1 Information You Provide Directly
        </h3>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Contact Information:</strong> Name, email address, phone number, and company name when you submit an enquiry or contact form.</li>
          <li><strong>Job Application Data:</strong> Resume, cover letter, education, and employment history when applying for positions via our Careers page.</li>
          <li><strong>Newsletter Subscriptions:</strong> Email address when you subscribe to our technology updates.</li>
          <li><strong>Communications:</strong> Messages and correspondence you send to us directly.</li>
        </ul>
        <h3 className="font-semibold text-feosBlack mt-4 mb-2">
          2.2 Information Collected Automatically
        </h3>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Log Data:</strong> IP address, browser type, operating system, referring URLs, pages visited, and time/date of access.</li>
          <li><strong>Cookies &amp; Tracking Technologies:</strong> We use cookies, web beacons, and similar technologies to enhance your browsing experience and analyze site traffic.</li>
          <li><strong>Device Information:</strong> Hardware model, operating system version, and unique device identifiers.</li>
        </ul>
        <h3 className="font-semibold text-feosBlack mt-4 mb-2">
          2.3 Information from Third Parties
        </h3>
        <p>We may receive information about you from third-party sources such as LinkedIn, social media platforms, or business partners, used solely for professional engagement purposes.</p>
      </>
    ),
  },
  {
    title: "3. How We Use Your Information",
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Respond to your enquiries and provide requested services.</li>
        <li>Process job applications and manage recruitment activities.</li>
        <li>Send newsletters, technology insights, and company updates (with your consent).</li>
        <li>Improve, personalize, and optimize our website and service offerings.</li>
        <li>Monitor and analyze usage patterns to enhance user experience.</li>
        <li>Comply with applicable legal obligations and enforce our agreements.</li>
        <li>Prevent fraudulent, unauthorized, or illegal activity.</li>
      </ul>
    ),
  },
  {
    title: "4. Cookies Policy",
    content: (
      <>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Essential Cookies:</strong> Required for the website to function correctly. These cannot be disabled.</li>
          <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with the site (e.g., Google Analytics).</li>
          <li><strong>Preference Cookies:</strong> Remember your settings and preferences for a better experience.</li>
        </ul>
        <p className="mt-3">You may control cookie settings through your browser preferences. Note that disabling certain cookies may affect website functionality.</p>
      </>
    ),
  },
  {
    title: "5. Sharing of Information",
    content: (
      <>
        <p>We do not sell, rent, or trade your personal information. We may share your data with:</p>
        <ul className="list-disc pl-6 mt-3 space-y-1">
          <li><strong>Service Providers:</strong> Third-party vendors who assist in operating our website or conducting our business, bound by confidentiality agreements.</li>
          <li><strong>Business Partners:</strong> With your consent, for collaborative service delivery or staff augmentation engagements.</li>
          <li><strong>Legal Authorities:</strong> When required by law, regulation, or court order.</li>
          <li><strong>Corporate Transactions:</strong> In connection with a merger, acquisition, or sale of assets, with prior notice to you.</li>
        </ul>
      </>
    ),
  },
  {
    title: "6. Data Retention",
    content: (
      <p>We retain your personal information for as long as necessary to fulfil the purposes described in this policy, or as required by law. Contact form submissions are retained for up to 2 years. Job application data is retained for up to 1 year from the date of application unless a longer retention is required by applicable employment law.</p>
    ),
  },
  {
    title: "7. Data Security",
    content: (
      <p>We implement industry-standard technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These include SSL/TLS encryption, access controls, and regular security audits. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
    ),
  },
  {
    title: "8. Your Rights",
    content: (
      <>
        <p>Depending on your jurisdiction, you may have the following rights regarding your personal data:</p>
        <ul className="list-disc pl-6 mt-3 space-y-1">
          <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
          <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
          <li><strong>Deletion:</strong> Request deletion of your personal data, subject to legal obligations.</li>
          <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time via the unsubscribe link in our emails.</li>
          <li><strong>Data Portability:</strong> Request transfer of your data in a commonly used format.</li>
        </ul>
        <p className="mt-3">
          To exercise any of these rights, please contact us at{" "}
          <a href="mailto:privacy@feostech.com" className="text-primary font-medium hover:underline">privacy@feostech.com</a>.
        </p>
      </>
    ),
  },
  {
    title: "9. Third-Party Links",
    content: (
      <p>Our website may contain links to third-party websites, including social media platforms such as LinkedIn and Instagram. We are not responsible for the privacy practices of those websites and encourage you to review their respective privacy policies.</p>
    ),
  },
  {
    title: "10. Children's Privacy",
    content: (
      <p>Our website and services are not directed to individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe a child has provided us with personal information, please contact us immediately.</p>
    ),
  },
  {
    title: "11. Changes to This Policy",
    content: (
      <p>We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. We will notify you of material changes by posting the revised policy on our website with an updated effective date. We encourage you to review this page regularly.</p>
    ),
  },
  {
    title: "12. Contact Us",
    content: (
      <ul className="space-y-1">
        <li><strong>FeOS Technologies Pvt. Ltd.</strong></li>
        <li>Email: <a href="mailto:privacy@feostech.com" className="text-primary font-medium hover:underline">privacy@feostech.com</a></li>
        <li>Website: <a href="https://www.feostech.com" className="text-primary font-medium hover:underline">www.feostech.com</a></li>
      </ul>
    ),
  },
];

const PrivacyPolicy = () => {
  return (
    <main>
      <Head>
        <title>Privacy Policy | FeOS Technologies</title>
        <meta name="description" content="Privacy Policy of FeOS Technologies Pvt. Ltd." />
      </Head>

      {/* Hero */}
      <div className="relative w-full h-[200px] md:h-[300px] lg:h-[380px] xd:h-[500px] overflow-hidden flex justify-center">
        <Image
          src={HeroBG}
          loading="lazy"
          placeholder="blur"
          alt="Privacy Policy"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute ml-6 xl:ml-28 p-1 xd:p-2 m-auto inset-0 flex flex-col items-start justify-center text-white">
          <div className="text-2xl md:text-sm lg:text-3xl xd:text-5xl font-bold mb-1 md:mb-4 xd:mb-6">
            Privacy Policy
          </div>
          <p className="text-[8px] md:text-xs lg:text-lg xd:text-2xl max-w-[212px] md:max-w-lg xd:max-w-[600px]">
            How we collect, use, and protect your information
          </p>
        </div>
      </div>

      {/* Content */}
      <section className="navbar_padding_x_axis pt-10 lg:pt-16 xd:pt-20 pb-16 lg:pb-24 xd:pb-36 max-w-4xl mx-auto">
        {sections.map((section, i) => (
          <div key={i} className="mb-8 lg:mb-10">
            <h2 className="text-feosBlack font-bold text-lg lg:text-2xl xd:text-3xl mb-3 pb-2 border-b-2 border-primary">
              {section.title}
            </h2>
            <div className="text-textDarkGrey text-xs xl:text-base xd:text-lg leading-relaxed">
              {section.content}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default PrivacyPolicy;
