import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Service | CHUCKLES CFD",
  description: "Terms governing access to and use of the CHUCKLES CFD portfolio website.",
};

const sections = [
  ["1. About these terms", "These Terms of Service govern your access to and use of the CHUCKLES CFD portfolio website at chucklescfd.primecfd.org. “CHUCKLES CFD”, “we”, “us” and “our” refer to the independent creative developer operating this portfolio under the CHUCKLES CFD name. By using this website, you agree to these terms. If you do not agree, please do not use the website."],
  ["2. Website purpose", "This website presents selected design and development work, describes services and provides a way to make professional enquiries. Project descriptions are portfolio summaries and are not an offer, guarantee or representation that a particular product or service is available for purchase from this website."],
  ["3. Intellectual property", "Unless otherwise stated, the original website design, layout, written copy, graphics, branding and code created for this portfolio are owned by or used with permission by CHUCKLES CFD and are protected by applicable intellectual-property laws. You may view the website and share links to it for personal or professional reference. You must not copy, reproduce, adapt, redistribute, commercially exploit or present our original materials as your own without prior written permission."],
  ["4. Portfolio projects and third-party rights", "The projects displayed in the portfolio may be owned by clients, collaborators or other third parties. Their names, logos, content and products remain the property of their respective owners. Their appearance here does not necessarily imply endorsement, partnership or ownership by CHUCKLES CFD. Project links lead to external websites that are governed by their own terms."],
  ["5. Acceptable use", "You agree not to misuse this website, attempt to gain unauthorised access to its systems, interfere with its operation, introduce malicious code, scrape or harvest information in a manner that violates applicable law, or use the contact form to send unlawful, abusive, misleading or unsolicited content."],
  ["6. Enquiries and communications", "Submitting the contact form does not create a client, employment, agency or other professional relationship. A project or service engagement exists only when separately agreed in writing. Please provide accurate contact information and do not submit confidential, sensitive or security-critical information through the form."],
  ["7. External links", "This website may contain links to third-party websites for convenience and portfolio demonstration. We do not control and are not responsible for their content, availability, security, products, services or policies. Accessing an external website is at your own discretion and risk."],
  ["8. Website availability and information", "We aim to keep the website accurate and available, but content may change and interruptions may occur due to maintenance, hosting, network or third-party service issues. The website and its content are provided on an “as available” basis. We do not guarantee uninterrupted access, error-free operation or that every project preview will always reflect the current state of its linked website."],
  ["9. No professional or financial advice", "Portfolio content is provided for general informational and demonstration purposes only. It is not legal, financial, investment, trading, tax or other regulated professional advice. You should obtain advice appropriate to your circumstances before relying on information for a decision."],
  ["10. Limitation of liability", "To the maximum extent permitted by applicable law, CHUCKLES CFD will not be liable for indirect, incidental, special or consequential loss, loss of profits, data, business or opportunity arising from your use of, or inability to use, this website or third-party websites linked from it. Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited."],
  ["11. Privacy", "Information submitted through the contact form is handled in accordance with our Privacy Policy. Please review it to understand how information is collected, used and processed."],
  ["12. Changes to these terms", "We may revise these terms to reflect changes to the website, our services or applicable law. The updated version will be published on this page with a revised date. Your continued use of the website after changes are published indicates acceptance of the revised terms, to the extent permitted by law."],
  ["13. Governing law", "These terms are governed by the laws of the Federal Republic of Nigeria, without preventing the application of mandatory consumer or other protections that apply in your country of residence. Any dispute should first be raised with us so we can attempt to resolve it in good faith. Where a dispute cannot be resolved informally, it will be handled by a court with competent jurisdiction."],
  ["14. Contact", "For questions about these terms, permissions or the website, contact hello@primecfd.org."],
];

export default function TermsOfService() {
  return <main className="min-h-screen bg-[#08090b] px-6 py-10 text-[#f3f1ed]"><div className="mx-auto max-w-3xl">
    <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#c5f467]"><ArrowLeft size={16}/> Back to portfolio</Link>
    <p className="mt-16 text-[11px] tracking-[.22em] text-[#c5f467]">CHUCKLES CFD / LEGAL</p>
    <h1 className="mt-4 text-5xl font-semibold tracking-[-.07em] sm:text-6xl">Terms of <span className="text-[#c5f467]">Service.</span></h1>
    <p className="mt-5 text-sm text-white/45">Last updated: 30 November 2026</p>
    <p className="mt-10 border-l border-[#c5f467] pl-5 text-base leading-8 text-white/70">These terms set out the basic rules for accessing and using the CHUCKLES CFD portfolio website.</p>
    <div className="mt-12 space-y-10">{sections.map(([heading, body]) => <section key={heading}><h2 className="text-lg font-medium tracking-tight">{heading}</h2><p className="mt-3 text-sm leading-8 text-white/55">{body}</p></section>)}</div>
    <div className="mt-14 border-t border-white/10 pt-8 text-sm leading-7 text-white/50">Questions? Contact <a className="text-[#c5f467] hover:underline" href="mailto:hello@primecfd.org">hello@primecfd.org</a>. Read our <Link className="text-[#c5f467] hover:underline" href="/privacy">Privacy Policy</Link>.</div>
    <footer className="mt-16 border-t border-white/10 py-6 text-xs text-white/30">© 2026 CHUCKLES CFD. ALL RIGHTS RESERVED.</footer>
  </div></main>;
}
