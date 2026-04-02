import React, { useState } from "react";
import { Link } from "react-router-dom";
import LegalModal from "./LegalModal";
import logo from "../assets/kloudkraft-logo.png";

const Footer = () => {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (type) => (e) => {
    e.preventDefault();
    setActiveModal(type);
  };

  const closeModal = () => setActiveModal(null);

  const mainLinks = [
    {
      title: "Program",
      links: [
        { name: "Labskraft", href: "/products/labskraft" },
        { name: "Taxila", href: "/products/taxila" },
        { name: "Kruise360", href: "/products/kruise360" },
        { name: "FAQs", href: "/#faq-section" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "Blog", href: "https://kloudkraft.medium.com/", external: true },
        { name: "About Us", href: "/contact" },
        { name: "CSR", href: "/explore/csr/sies" },
      ],
    },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "#", onClick: openModal('privacy') },
    { name: "Terms & Conditions", href: "#", onClick: openModal('terms') },
  ];

  const socialLinks = [
    {
      name: "X (Twitter)",
      url: "https://x.com/KraftKloud?t=e7ZUo2DcWplqhCDr0du6bQ&s=09",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/kloudkraft-consultancy/posts/?feedView=all",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/kloudkraft_ig/",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.451 2.53c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
        </svg>
      ),
    },
  ];

  const privacyContent = (
    <div className="space-y-6">
      <p>Last updated: January 2025</p>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">1. Introduction</h3>
        <p>KloudKraft ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">2. Data We Collect</h3>
        <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Identity Data includes first name, last name, username or similar identifier.</li>
          <li>Contact Data includes email address and telephone numbers.</li>
          <li>Technical Data includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform.</li>
        </ul>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">3. How We Use Your Data</h3>
        <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>To provide the educational services and products you have requested.</li>
          <li>To manage our relationship with you.</li>
          <li>To improve our website, products/services, marketing, customer relationships and experiences.</li>
        </ul>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">4. Data Security</h3>
        <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.</p>
      </section>
    </div>
  );

  const termsContent = (
    <div className="space-y-6">
      <p>Last updated: January 2025</p>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">1. Agreement to Terms</h3>
        <p>By accessing our website and using our services, you agree to be bound by these Terms and Conditions. If you do not agree to abide by the terms of this Agreement, you are not authorized to use or access the website and its services.</p>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">2. Educational Services</h3>
        <p>KloudKraft provides educational content, workshops, and training programs. While we strive for accuracy, we cannot guarantee that all information is entirely free of errors. The content is provided for educational purposes only.</p>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">3. Intellectual Property</h3>
        <p>The content, organization, graphics, design, compilation, magnetic translation, digital conversion and other matters related to the Site are protected under applicable copyrights, trademarks and other proprietary (including but not limited to intellectual property) rights.</p>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">4. User Conduct</h3>
        <p>You agree to use our services only for lawful purposes. You are prohibited from posting on or transmitting through the Site any material that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, sexually explicit, profane, hateful, racially, ethnically, or otherwise objectionable.</p>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-3 text-gray-900">5. Limitation of Liability</h3>
        <p>In no event will KloudKraft be liable for any damages, including without limitation direct or indirect, special, incidental, or consequential damages, losses or expenses arising in connection with this site or any linked site or use thereof.</p>
      </section>
    </div>
  );

  return (
    <footer className="relative bg-gray-50 pt-20 pb-64 overflow-hidden">
      {/* Large Background Watermark */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[10%] pointer-events-none select-none w-full flex justify-center items-center overflow-hidden z-0 opacity-10">
        <div className="flex items-center gap-[0.5vw]">
          {/* Logo K in Watermark */}
          <div className="text-[20vw] font-bold bg-gradient-to-b from-gray-900 via-gray-400 to-white bg-clip-text text-transparent tracking-tighter leading-none whitespace-nowrap">
            KloudKraft
          </div>
        </div>
      </div>

      <div className="w-[96%] sm:w-[96%] md:w-[96%] lg:max-w-[96%] mx-auto relative z-10">
        {/* Floating Card Container */}
        <div className="bg-white rounded-[1.5rem] sm:rounded-[2.5rem] shadow-xl shadow-gray-200/50 p-5 sm:p-8 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-8 mb-10 sm:mb-16">

            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  <img src={logo} alt="KloudKraft Logo" className="w-8 h-8 object-contain" />
                </div>
                <span className="text-2xl font-bold text-gray-900 tracking-tight">

                  KloudKraft</span>
              </div>

              <p className="text-gray-500 text-lg leading-relaxed max-w-md">
                Transforming careers through comprehensive, hands-on training programs. Empowering the next generation of cloud experts.
              </p>

              <div className="flex gap-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-900 hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns - Pushed to the right */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 lg:pl-12">
              {mainLinks.map((section, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-gray-900 mb-6">{section.title}</h3>
                  <ul className="space-y-4">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        {link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-gray-900 transition-colors"
                          >
                            {link.name}
                          </a>
                        ) : (
                          <Link
                            to={link.href}
                            className="text-gray-500 hover:text-gray-900 transition-colors"
                          >
                            {link.name}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 KloudKraft. All rights reserved.
            </p>

            <div className="flex gap-6">
              {legalLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={link.onClick}
                  className="text-gray-400 hover:text-gray-900 text-sm transition-colors underline decoration-transparent hover:decoration-gray-900 underline-offset-4"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legal Modals */}
      <LegalModal
        isOpen={activeModal === 'privacy'}
        onClose={closeModal}
        title="Privacy Policy"
      >
        {privacyContent}
      </LegalModal>

      <LegalModal
        isOpen={activeModal === 'terms'}
        onClose={closeModal}
        title="Terms & Conditions"
      >
        {termsContent}
      </LegalModal>
    </footer>
  );
};

export default Footer;
