import Head from "next/head";
import Image from "next/image";
import React from "react";
import HeroBG from "../public/terms and conditions.png";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: (
      <>
        <p>
          By accessing or using the website at <strong>www.feostech.com</strong> or
          engaging any service offered by FeOS Technologies Pvt. Ltd. ("FeOS," "we,"
          "our," or "us"), you agree to be bound by these Terms and Conditions
          ("Terms"). If you do not agree, you must not use this website or our services.
        </p>
        <p className="mt-3">
          These Terms apply to all visitors, users, clients, and any other party who
          accesses or uses our website or services.
        </p>
      </>
    ),
  },
  {
    title: "2. Services Provided",
    content: (
      <>
        <p>FeOS Technologies provides the following categories of services:</p>
        <ul className="list-disc pl-6 mt-3 space-y-1">
          <li><strong>Application Services:</strong> Embedded DevOps, cloud migration, cloud computing, and application development.</li>
          <li><strong>Staff Augmentation:</strong> Placement of skilled professionals in Embedded Systems, ServiceNow, and related disciplines.</li>
          <li><strong>Technology Consulting:</strong> IT development, program management, and service delivery advisory.</li>
          <li><strong>Training Programs:</strong> Instructor-led and online training in Embedded Systems, Embedded DevOps, ServiceNow, Cloud Computing, MERN Stack, and Graphic Design.</li>
        </ul>
        <p className="mt-3">The scope, deliverables, timelines, and fees for specific engagements shall be governed by a separate Statement of Work (SOW) or Service Agreement executed between FeOS and the client.</p>
      </>
    ),
  },
  {
    title: "3. Use of the Website",
    content: (
      <>
        <h3 className="font-semibold text-feosBlack mt-4 mb-2">3.1 Permitted Use</h3>
        <p>You may use this website for lawful purposes and in accordance with these Terms. You agree to use the site only to access information about FeOS services, submit legitimate enquiries, and engage with published content.</p>
        <h3 className="font-semibold text-feosBlack mt-4 mb-2">3.2 Prohibited Activities</h3>
        <p>You must not:</p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Use the website in any way that violates applicable local, national, or international laws or regulations.</li>
          <li>Attempt to gain unauthorized access to any part of the website, server, or any system connected to the website.</li>
          <li>Transmit any unsolicited or unauthorized advertising, spam, or promotional material.</li>
          <li>Reverse-engineer, decompile, or disassemble any part of the website's software.</li>
          <li>Upload or transmit viruses, malware, or any other malicious code.</li>
          <li>Scrape, crawl, or harvest content or data from the website without prior written consent.</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Intellectual Property",
    content: (
      <>
        <p>All content on this website — including but not limited to text, graphics, logos, icons, images, audio clips, and software — is the property of FeOS Technologies Pvt. Ltd. or its content suppliers and is protected under applicable intellectual property laws in India and internationally.</p>
        <p className="mt-3">You may not reproduce, distribute, modify, create derivative works from, publicly display, or exploit any content from this website without our express written permission.</p>
      </>
    ),
  },
  {
    title: "5. Confidentiality",
    content: (
      <p>In the course of engaging FeOS for services, both parties may exchange confidential and proprietary information. Each party agrees to hold the other's confidential information in strict confidence and not to disclose it to third parties without prior written consent. This obligation survives the termination of any service engagement.</p>
    ),
  },
  {
    title: "6. Payment Terms",
    content: (
      <ul className="list-disc pl-6 space-y-1">
        <li>Invoices are due within 30 days of issuance unless otherwise agreed in writing.</li>
        <li>Late payments may be subject to interest at the rate specified in the applicable SOW or, if not specified, at 1.5% per month.</li>
        <li>All fees are exclusive of applicable taxes (including GST) unless stated otherwise.</li>
        <li>Training program fees must be paid prior to the commencement of training, unless a credit arrangement has been agreed.</li>
      </ul>
    ),
  },
  {
    title: "7. Cancellation and Refund Policy",
    content: (
      <>
        <h3 className="font-semibold text-feosBlack mt-4 mb-2">7.1 Training Programs</h3>
        <ul className="list-disc pl-6 space-y-1">
          <li>Cancellations made more than 14 days before the program start date: Full refund.</li>
          <li>Cancellations made 7–14 days before the start date: 50% refund.</li>
          <li>Cancellations made less than 7 days before the start date: No refund. Transfers to a future cohort may be arranged at FeOS's discretion.</li>
        </ul>
        <h3 className="font-semibold text-feosBlack mt-4 mb-2">7.2 Consulting &amp; Staff Augmentation Services</h3>
        <p>Cancellation and termination terms for consulting and staff augmentation engagements are governed by the specific clauses in the executed SOW or Master Service Agreement.</p>
      </>
    ),
  },
  {
    title: "8. Limitation of Liability",
    content: (
      <>
        <p>To the maximum extent permitted by applicable law, FeOS Technologies Pvt. Ltd. shall not be liable for any indirect, incidental, special, consequential, or punitive damages — including but not limited to loss of profits, data, goodwill, or business interruption — arising from your use of or inability to use our website or services.</p>
        <p className="mt-3">Our total liability for any claim arising under these Terms shall not exceed the fees paid by you to FeOS in the three (3) months preceding the event giving rise to the claim.</p>
      </>
    ),
  },
  {
    title: "9. Disclaimer of Warranties",
    content: (
      <p>The website and its content are provided on an "as is" and "as available" basis without any warranties, express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. FeOS does not warrant that the website will be uninterrupted, error-free, or free of harmful components.</p>
    ),
  },
  {
    title: "10. Third-Party Links",
    content: (
      <p>Our website may contain links to third-party websites for your convenience. FeOS does not endorse or assume responsibility for the content, privacy policies, or practices of any third-party websites. We encourage you to review the terms and policies of any third-party sites you visit.</p>
    ),
  },
  {
    title: "11. Governing Law and Dispute Resolution",
    content: (
      <p>These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms shall first be attempted to be resolved through good-faith negotiation between the parties. If unresolved within 30 days, disputes shall be submitted to binding arbitration in accordance with the Arbitration and Conciliation Act, 1996, in Chennai, Tamil Nadu, India.</p>
    ),
  },
  {
    title: "12. Modifications to Terms",
    content: (
      <p>FeOS reserves the right to modify these Terms at any time. Changes will be posted on this page with an updated effective date. Your continued use of the website after any changes constitutes your acceptance of the revised Terms. We recommend reviewing this page periodically.</p>
    ),
  },
  {
    title: "13. Severability",
    content: (
      <p>If any provision of these Terms is found to be unenforceable or invalid under applicable law, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall continue in full force and effect.</p>
    ),
  },
  {
    title: "14. Contact Us",
    content: (
      <ul className="space-y-1">
        <li><strong>FeOS Technologies Pvt. Ltd.</strong></li>
        <li>Email: <a href="mailto:legal@feostech.com" className="text-primary font-medium hover:underline">legal@feostech.com</a></li>
        <li>Website: <a href="https://www.feostech.com" className="text-primary font-medium hover:underline">www.feostech.com</a></li>
      </ul>
    ),
  },
];

const TermsAndConditions = () => {
  return (
    <main>
      <Head>
        <title>Terms &amp; Conditions | FeOS Technologies</title>
        <meta name="description" content="Terms and Conditions governing the use of the FeOS Technologies website and services." />
      </Head>

      {/* Hero */}
      <div className="relative w-full h-[200px] md:h-[300px] lg:h-[380px] xd:h-[500px] overflow-hidden flex justify-center">
        <Image
          src={HeroBG}
          loading="lazy"
          placeholder="blur"
          alt="Terms and Conditions"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute ml-6 xl:ml-28 p-1 xd:p-2 m-auto inset-0 flex flex-col items-start justify-center text-white">
          <div className="text-2xl md:text-sm lg:text-3xl xd:text-5xl font-bold mb-1 md:mb-4 xd:mb-6">
            Terms &amp; Conditions
          </div>
          <p className="text-[8px] md:text-xs lg:text-lg xd:text-2xl max-w-[212px] md:max-w-lg xd:max-w-[600px]">
            The rules and guidelines governing use of FeOS Technologies services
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

export default TermsAndConditions;
