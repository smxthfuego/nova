import React from 'react';
import { Layout } from '../components/Layout';
import { Shield, Lock, Eye, UserCheck, Database, Mail } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const PrivacyPolicy = () => {
  return (
    <Layout>
      <Helmet>
        <title>Privacy Policy | Nova Decorative</title>
        <meta name="description" content="Privacy Policy for Nova Decorative. Learn how we collect, use, and protect your personal information." />
      </Helmet>

      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 pt-20">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield size={40} className="text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Privacy Policy</h1>
            <p className="text-lg text-secondary/80 mb-4">Last Updated: January 2025</p>
            <p className="text-base text-secondary max-w-2xl mx-auto">
              At Nova Decorative, we are committed to protecting your privacy and ensuring the security of your personal information.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            
            {/* Introduction */}
            <div className="mb-12">
              <p className="text-base text-secondary leading-relaxed mb-4">
                This Privacy Policy describes how Nova Decorative ("we," "us," or "our") collects, uses, and protects your personal information when you visit our website or use our services. By accessing our website, you agree to the terms outlined in this policy.
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Database size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">1. Information We Collect</h2>
                </div>
              </div>
              <div className="pl-16 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">1.1 Personal Information</h3>
                  <p className="text-secondary leading-relaxed mb-2">We may collect the following personal information:</p>
                  <ul className="list-disc pl-6 space-y-1 text-secondary">
                    <li>Name and contact details (email address, phone number)</li>
                    <li>Shipping and billing addresses</li>
                    <li>Business information (company name, GST number for dealers)</li>
                    <li>Payment information (processed securely through third-party payment gateways)</li>
                    <li>Communication preferences and inquiry details</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">1.2 Automatically Collected Information</h3>
                  <p className="text-secondary leading-relaxed mb-2">When you visit our website, we automatically collect:</p>
                  <ul className="list-disc pl-6 space-y-1 text-secondary">
                    <li>IP address and browser type</li>
                    <li>Device information and operating system</li>
                    <li>Pages visited and time spent on our website</li>
                    <li>Referring website and search terms used</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">2. How We Use Your Information</h2>
                </div>
              </div>
              <div className="pl-16 space-y-3">
                <p className="text-secondary leading-relaxed">We use your information for the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2 text-secondary">
                  <li><strong>Order Processing:</strong> To process and fulfill your orders, including shipping and delivery</li>
                  <li><strong>Customer Service:</strong> To respond to inquiries, provide support, and communicate about your orders</li>
                  <li><strong>Marketing:</strong> To send promotional materials, product updates, and special offers (with your consent)</li>
                  <li><strong>Website Improvement:</strong> To analyze usage patterns and improve our website functionality</li>
                  <li><strong>Legal Compliance:</strong> To comply with applicable laws, regulations, and legal processes</li>
                  <li><strong>Fraud Prevention:</strong> To detect and prevent fraudulent transactions and protect our business</li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <UserCheck size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">3. Information Sharing and Disclosure</h2>
                </div>
              </div>
              <div className="pl-16 space-y-3">
                <p className="text-secondary leading-relaxed">We do not sell or rent your personal information to third parties. We may share your information with:</p>
                <ul className="list-disc pl-6 space-y-2 text-secondary">
                  <li><strong>Service Providers:</strong> Third-party vendors who assist with payment processing, shipping, email delivery, and website hosting</li>
                  <li><strong>Business Partners:</strong> Authorized dealers and distributors for order fulfillment (with your consent)</li>
                  <li><strong>Legal Authorities:</strong> When required by law or to protect our rights and safety</li>
                  <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets</li>
                </ul>
                <p className="text-secondary leading-relaxed mt-4">
                  All third parties are contractually obligated to maintain the confidentiality and security of your information.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lock size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">4. Data Security</h2>
                </div>
              </div>
              <div className="pl-16 space-y-3">
                <p className="text-secondary leading-relaxed">
                  We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. These measures include:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-secondary">
                  <li>Secure Socket Layer (SSL) encryption for data transmission</li>
                  <li>Secure servers and databases with restricted access</li>
                  <li>Regular security audits and vulnerability assessments</li>
                  <li>Employee training on data protection and privacy practices</li>
                </ul>
                <p className="text-secondary leading-relaxed mt-4">
                  However, no method of transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">5. Your Rights and Choices</h2>
                </div>
              </div>
              <div className="pl-16 space-y-3">
                <p className="text-secondary leading-relaxed">You have the following rights regarding your personal information:</p>
                <ul className="list-disc pl-6 space-y-2 text-secondary">
                  <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                  <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time</li>
                  <li><strong>Data Portability:</strong> Request transfer of your data to another service provider</li>
                  <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing where applicable</li>
                </ul>
                <p className="text-secondary leading-relaxed mt-4">
                  To exercise these rights, please contact us at <a href="mailto:info@novadecorative.com" className="text-accent hover:underline">info@novadecorative.com</a>
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">6. Cookies and Tracking Technologies</h2>
              <div className="space-y-3 text-secondary leading-relaxed">
                <p>
                  We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. Cookies are small text files stored on your device.
                </p>
                <p><strong>Types of cookies we use:</strong></p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Essential Cookies:</strong> Required for website functionality</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website</li>
                  <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
                </ul>
                <p className="mt-3">
                  You can control cookies through your browser settings. However, disabling cookies may affect website functionality.
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">7. Third-Party Links</h2>
              <p className="text-secondary leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies before providing any personal information.
              </p>
            </div>

            {/* Section 8 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">8. Children's Privacy</h2>
              <p className="text-secondary leading-relaxed">
                Our website and services are not intended for children under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
              </p>
            </div>

            {/* Section 9 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">9. Changes to This Privacy Policy</h2>
              <p className="text-secondary leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of significant changes by posting the updated policy on our website with a revised "Last Updated" date. Your continued use of our website after such changes constitutes acceptance of the updated policy.
              </p>
            </div>

            {/* Section 10 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">10. Contact Us</h2>
              <p className="text-secondary leading-relaxed mb-4">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <p className="text-primary font-semibold mb-2">Nova Decorative</p>
                <p className="text-secondary text-sm leading-relaxed">
                  Email: <a href="mailto:info@novadecorative.com" className="text-accent hover:underline">info@novadecorative.com</a><br />
                  Phone: <a href="tel:+919558011107" className="text-accent hover:underline">+91 95580 11107</a><br />
                  Website: <a href="https://www.novadecorative.com" className="text-accent hover:underline">www.novadecorative.com</a>
                </p>
              </div>
            </div>

            {/* Footer Note */}
            <div className="border-t border-gray-200 pt-8">
              <p className="text-sm text-secondary/60 text-center">
                By using our website, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.
              </p>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
