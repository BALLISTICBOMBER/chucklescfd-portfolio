import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | CHUCKLES CFD",
  description: "How CHUCKLES CFD handles information submitted through its portfolio website.",
};

const sections = [
  ["1. Introduction", "CHUCKLES CFD respects your privacy. This Privacy Policy explains how information is collected, used, stored and shared when you visit chucklescfd.primecfd.org or contact us through the website. In this policy, “CHUCKLES CFD”, “we”, “us” and “our” refer to the independent creative developer operating this portfolio."],
  ["2. Information we collect", "If you use the contact form, we receive the information you choose to submit, including your name, email address, subject and message. Please do not submit passwords, payment-card details, government identification numbers, health information or other sensitive personal information. When you visit the website, hosting and security services may process technical information needed to deliver, maintain and protect the site, such as IP address, browser and device information, request timestamps and diagnostic or security logs."],
  ["3. How we use information", "We use information submitted through the contact form to review and respond to enquiries, discuss potential projects, provide information you request and manage relevant professional communications. Technical information may be used to operate the website, diagnose errors, maintain performance, prevent misuse and protect the site and its visitors."],
  ["4. Legal grounds for processing", "Where applicable data-protection law requires a legal basis, we process enquiry information where it is necessary to take steps at your request, respond to an enquiry, pursue our legitimate interests in managing professional communications and protecting the website, or comply with a legal obligation. Where consent is required, we will seek it."],
  ["5. Service providers and sharing", "The contact form is processed through Web3Forms, which receives submitted form information and provides the form-delivery service. The website is hosted and delivered through Vercel. These providers may process information through their own systems and service partners to provide their services. We do not sell personal information. We may disclose information where required by law, to respond to lawful requests, or where reasonably necessary to protect the website, our rights or the safety of others."],
  ["6. International processing", "Our service providers may process information in countries outside the country where you live, including outside Nigeria. Where applicable, we rely on the providers’ safeguards and take reasonable steps to ensure that personal information receives an appropriate level of protection in accordance with applicable law."],
  ["7. Retention of information", "We retain enquiry information only for as long as reasonably necessary to respond to you, manage a potential or ongoing professional relationship, maintain appropriate business records and meet legal obligations. Information processed by Web3Forms may also be subject to that provider’s retention practices and account settings. You can contact us to ask about information we hold, subject to applicable legal requirements."],
  ["8. Your privacy rights", "Depending on your location and applicable law, you may have the right to request access to personal information, correction of inaccurate information, deletion, restriction of processing, objection to certain processing, or a copy of information you provided. You may also have the right to withdraw consent where processing is based on consent and to lodge a complaint with a relevant data-protection authority. To make a request, email hello@primecfd.org with the subject “Privacy Request”. We may need to verify your identity before acting on a request. In Nigeria, the Nigeria Data Protection Commission is the relevant data-protection authority."],
  ["9. Security", "We take reasonable steps to protect information and use established service providers for website hosting and contact-form delivery. However, no website, internet transmission or electronic storage method can be guaranteed to be completely secure. For your protection, do not send sensitive or confidential information through the contact form."],
  ["10. External websites", "This website may link to projects, platforms and other third-party websites. Those websites are operated independently and have their own privacy notices and practices. We are not responsible for how external websites collect or use information. Please review their privacy policies before providing information to them."],
  ["11. Children’s privacy", "This portfolio is intended for a general professional audience and is not designed to knowingly collect personal information from children. If you believe a child has submitted personal information through this website, please contact us so that we can review the matter."],
  ["12. Changes to this policy", "We may update this Privacy Policy when our website, services or legal obligations change. The revised policy will be published on this page and the “Last updated” date will be amended. We encourage you to review this page periodically."],
  ["13. Contact", "For questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, contact hello@primecfd.org."],
];

export default function PrivacyPolicy() {
  return <main className="min-h-screen bg-[#08090b] px-6 py-10 text-[#f3f1ed]"><div className="mx-auto max-w-3xl">
    <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#c5f467]"><ArrowLeft size={16}/> Back to portfolio</Link>
    <p className="mt-16 text-[11px] tracking-[.22em] text-[#c5f467]">CHUCKLES CFD / LEGAL</p>
    <h1 className="mt-4 text-5xl font-semibold tracking-[-.07em] sm:text-6xl">Privacy <span className="text-[#c5f467]">Policy.</span></h1>
    <p className="mt-5 text-sm text-white/45">Last updated: 30 November 2026</p>
    <p className="mt-10 border-l border-[#c5f467] pl-5 text-base leading-8 text-white/70">This policy sets out how information is handled when you visit the CHUCKLES CFD website or contact us about a project or professional enquiry.</p>
    <div className="mt-12 space-y-10">{sections.map(([heading, body]) => <section key={heading}><h2 className="text-lg font-medium tracking-tight">{heading}</h2><p className="mt-3 text-sm leading-8 text-white/55">{body}</p></section>)}</div>
    <div className="mt-14 border-t border-white/10 pt-8 text-sm leading-7 text-white/50">For privacy enquiries, contact <a className="text-[#c5f467] hover:underline" href="mailto:hello@primecfd.org">hello@primecfd.org</a>. You may also review our <Link className="text-[#c5f467] hover:underline" href="/terms">Terms of Service</Link>.</div>
    <footer className="mt-16 border-t border-white/10 py-6 text-xs text-white/30">© 2026 CHUCKLES CFD. ALL RIGHTS RESERVED.</footer>
  </div></main>;
}
