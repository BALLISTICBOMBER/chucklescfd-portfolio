import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | CHUCKLES CFD",
  description: "Learn how CHUCKLES CFD collects, uses and protects information submitted through this portfolio website.",
};

const sections = [
  ["1. Who we are", "CHUCKLES CFD is the portfolio brand of an independent creative developer. This policy applies to the website at chucklescfd.primecfd.org and explains how information is handled when you browse the site or contact us. For privacy questions, contact hello@primecfd.org."],
  ["2. Information we collect", "When you use the contact form, we collect the details you choose to provide: your name, email address, subject and message. Please do not submit passwords, payment details, health information or other sensitive personal information. Our website host and security infrastructure may also process limited technical information, such as IP address, browser details, request timestamps and diagnostic logs, to deliver and protect the website."],
  ["3. Why we use your information", "We use contact-form information to read and respond to enquiries, discuss potential projects, provide requested information and maintain a record of relevant business communications. Technical information may be used to operate, secure, troubleshoot and maintain the website."],
  ["4. Lawful basis", "Where applicable, we process enquiry information because it is necessary to take steps at your request before a potential engagement, to respond to your enquiry or for our legitimate interests in managing professional communications and securing the website. Where consent is required by applicable law, we will request it."],
  ["5. Service providers and disclosures", "Contact-form submissions are transmitted to Web3Forms, which processes form data on our behalf and delivers notifications to the inbox configured for this website. Website hosting and delivery are provided through Vercel. These providers may process information through their infrastructure and service partners. We do not sell your personal information. We may disclose information where required by law or where reasonably necessary to protect the website, our rights or the safety of others."],
  ["6. International processing", "Our service providers may process information in countries other than the country where you are located. Where applicable, we take reasonable steps to use providers that maintain appropriate safeguards for international processing and transfers."],
  ["7. Retention", "We keep enquiry information only for as long as reasonably necessary to respond, manage the relationship, maintain appropriate business records and meet legal obligations. Web3Forms' own retention settings and policies also apply to data processed through its service; its published policy states that form submissions may be retained for up to three years, subject to available account settings and deletion options."],
  ["8. Your privacy rights", "Depending on your location and applicable law, you may have rights to request access to your personal information, correction of inaccurate information, deletion, restriction or objection to certain processing, or a copy of information you provided. To make a request, email hello@primecfd.org with the subject “Privacy Request”. We may need to verify your identity before responding. You may also have the right to complain to the relevant data protection authority, including the Nigeria Data Protection Commission where applicable."],
  ["9. Security", "We use reputable service providers and reasonable technical and organisational measures to protect information. No internet transmission or storage system can be guaranteed to be completely secure. Please avoid sending sensitive information through the contact form."],
  ["10. Third-party websites", "The portfolio may link to external websites and projects. Those websites operate independently and have their own privacy practices. We are not responsible for their content, security or privacy policies; review their policies before submitting information to them."],
  ["11. Children", "This portfolio is intended for a general professional audience and is not designed to solicit personal information from children. Please do not submit information on behalf of a child."],
  ["12. Changes to this policy", "We may update this policy when our website, services or legal obligations change. The latest version will be published on this page with its updated date."],
];

export default function PrivacyPolicy() {
  return <main className="min-h-screen bg-[#08090b] px-6 py-10 text-[#f3f1ed]"><div className="mx-auto max-w-3xl">
    <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#c5f467]"><ArrowLeft size={16}/> Back to portfolio</Link>
    <p className="mt-16 text-[11px] tracking-[.22em] text-[#c5f467]">CHUCKLES CFD / LEGAL</p>
    <h1 className="mt-4 text-5xl font-semibold tracking-[-.07em] sm:text-6xl">Privacy <span className="text-[#c5f467]">Policy.</span></h1>
    <p className="mt-5 text-sm text-white/45">Last updated: 30 November 2026</p>
    <p className="mt-10 border-l border-[#c5f467] pl-5 text-base leading-8 text-white/70">Your privacy matters. This policy explains what information this website handles, why it is used and the choices available to you.</p>
    <div className="mt-12 space-y-10">{sections.map(([heading, body]) => <section key={heading}><h2 className="text-lg font-medium tracking-tight">{heading}</h2><p className="mt-3 text-sm leading-8 text-white/55">{body}</p></section>)}</div>
    <div className="mt-14 border-t border-white/10 pt-8 text-sm leading-7 text-white/50">Questions or privacy requests? Contact <a className="text-[#c5f467] hover:underline" href="mailto:hello@primecfd.org">hello@primecfd.org</a>. Read our <Link className="text-[#c5f467] hover:underline" href="/terms">Terms of Service</Link>.</div>
    <footer className="mt-16 border-t border-white/10 py-6 text-xs text-white/30">© 2026 CHUCKLES CFD. ALL RIGHTS RESERVED.</footer>
  </div></main>;
}
