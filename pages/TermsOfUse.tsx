import React from 'react';
import { Layout } from '../components/Layout';
import { FileText, AlertCircle, ShoppingCart, Ban, Scale, RefreshCw } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const TermsOfUse = () => {
  return (
    <Layout>
      <Helmet>
        <title>Terms of Use | Nova Decorative</title>
        <meta name="description" content="Terms of Use for Nova Decorative. Read our terms and conditions for using our website and services." />
      </Helmet>

      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 pt-20">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText size={40} className="text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Terms of Use</h1>
            <p className="text-lg text-secondary/80 mb-4">Last Updated: January 2025</p>
            <p className="text-base text-secondary max-w-2xl mx-auto">
              Please read these terms carefully before using our website or purchasing our products.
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
                Welcome to Nova Decorative. These Terms of Use ("Terms") govern your access to and use of our website, products, and services. By accessing or using our website, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please do not use our website.
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">1. Acceptance of Terms</h2>
                </div>
              </div>
              <div className="pl-16 space-y-3">
                <p className="text-secondary leading-relaxed">
                  By accessing and using this website, you accept and agree to be bound by these Terms and our Privacy Policy. These Terms apply to all visitors, users, and others who access or use our services.
                </p>
                <p className="text-secondary leading-relaxed">
                  We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting on this page. Your continued use of the website after changes are posted constitutes acceptance of the modified Terms.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ShoppingCart size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">2. Products and Services</h2>
                </div>
              </div>
              <div className="pl-16 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">2.1 Product Information</h3>
                  <p className="text-secondary leading-relaxed">
                    We strive to provide accurate product descriptions, specifications, and images. However, we do not warrant that product descriptions, colors, or other content on our website are accurate, complete, reliable, current, or error-free. Product colors may vary slightly due to screen settings and lighting conditions.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">2.2 Pricing</h3>
                  <p className="text-secondary leading-relaxed">
                    All prices are listed in Indian Rupees (INR) and are subject to change without notice. We reserve the right to modify prices at any time. Prices do not include shipping, handling, taxes, or other charges unless explicitly stated. The final price will be confirmed at the time of order placement.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">2.3 Product Availability</h3>
                  <p className="text-secondary leading-relaxed">
                    Product availability is subject to change. We reserve the right to limit quantities, discontinue products, or refuse orders at our discretion. If a product becomes unavailable after you place an order, we will notify you and offer a refund or alternative product.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Scale size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">3. Orders and Payment</h2>
                </div>
              </div>
              <div className="pl-16 space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">3.1 Order Acceptance</h3>
                  <p className="text-secondary leading-relaxed">
                    Your order constitutes an offer to purchase products. We reserve the right to accept or reject any order for any reason, including product availability, errors in pricing or product information, or suspected fraudulent activity. Order confirmation does not guarantee acceptance.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">3.2 Payment Terms</h3>
                  <ul className="list-disc pl-6 space-y-2 text-secondary">
                    <li>Payment must be made in full before order processing</li>
                    <li>We accept major credit cards, debit cards, UPI, net banking, and other payment methods as displayed</li>
                    <li>All payments are processed through secure third-party payment gateways</li>
                    <li>For bulk orders or dealer purchases, custom payment terms may be arranged</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">3.3 Order Cancellation</h3>
                  <p className="text-secondary leading-relaxed">
                    You may cancel your order within 24 hours of placement, provided it has not been shipped. Once an order is shipped, cancellation is not possible, but you may return the product according to our return policy. We reserve the right to cancel orders due to product unavailability, pricing errors, or other unforeseen circumstances.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <RefreshCw size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">4. Shipping and Delivery</h2>
                </div>
              </div>
              <div className="pl-16 space-y-3">
                <p className="text-secondary leading-relaxed">
                  We ship products across India and internationally. Shipping costs and delivery times vary based on location and order size. Estimated delivery times are provided at checkout but are not guaranteed.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-secondary">
                  <li>Delivery times are estimates and may be affected by factors beyond our control</li>
                  <li>Risk of loss and title pass to you upon delivery to the carrier</li>
                  <li>You are responsible for providing accurate shipping information</li>
                  <li>Additional customs duties or taxes may apply for international orders</li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">5. Returns and Refunds</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">5.1 Return Policy</h3>
                  <p className="text-secondary leading-relaxed mb-2">
                    We accept returns within 7 days of delivery for defective or damaged products. To be eligible for a return:
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-secondary">
                    <li>Products must be unused and in original packaging</li>
                    <li>You must provide proof of purchase</li>
                    <li>Custom or made-to-order products are not eligible for return</li>
                    <li>Return shipping costs are the customer's responsibility unless the product is defective</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">5.2 Refund Process</h3>
                  <p className="text-secondary leading-relaxed">
                    Once we receive and inspect your return, we will notify you of the approval or rejection. Approved refunds will be processed within 7-10 business days to your original payment method. Shipping charges are non-refundable.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">6. Intellectual Property Rights</h2>
              <div className="space-y-3 text-secondary leading-relaxed">
                <p>
                  All content on this website, including text, graphics, logos, images, product designs, and software, is the property of Nova Decorative or its licensors and is protected by Indian and international copyright, trademark, and other intellectual property laws.
                </p>
                <p><strong>You may not:</strong></p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Reproduce, distribute, or display any content without written permission</li>
                  <li>Use our trademarks, logos, or brand names without authorization</li>
                  <li>Modify, reverse engineer, or create derivative works from our content</li>
                  <li>Use automated systems to access or scrape our website</li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Ban size={24} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-2">7. Prohibited Uses</h2>
                </div>
              </div>
              <div className="pl-16 space-y-3">
                <p className="text-secondary leading-relaxed">You agree not to use our website for any unlawful purpose or in any way that:</p>
                <ul className="list-disc pl-6 space-y-2 text-secondary">
                  <li>Violates any applicable laws or regulations</li>
                  <li>Infringes on the rights of others</li>
                  <li>Transmits harmful code, viruses, or malicious software</li>
                  <li>Attempts to gain unauthorized access to our systems</li>
                  <li>Interferes with the proper functioning of the website</li>
                  <li>Impersonates any person or entity</li>
                  <li>Harasses, threatens, or harms others</li>
                </ul>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">8. Limitation of Liability</h2>
              <div className="space-y-3 text-secondary leading-relaxed">
                <p>
                  To the fullest extent permitted by law, Nova Decorative shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or products, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Loss of profits, revenue, or business opportunities</li>
                  <li>Loss of data or information</li>
                  <li>Personal injury or property damage</li>
                  <li>Errors or omissions in content</li>
                </ul>
                <p className="mt-3">
                  Our total liability for any claim arising from your use of our website or products shall not exceed the amount you paid for the product or service in question.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">9. Warranty Disclaimer</h2>
              <p className="text-secondary leading-relaxed">
                Our products are provided "as is" without warranties of any kind, either express or implied. We do not warrant that our products will meet your requirements or that they will be error-free, uninterrupted, or secure. We disclaim all warranties, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement.
              </p>
            </div>

            {/* Section 10 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">10. Indemnification</h2>
              <p className="text-secondary leading-relaxed">
                You agree to indemnify, defend, and hold harmless Nova Decorative, its officers, directors, employees, and agents from any claims, liabilities, damages, losses, or expenses (including legal fees) arising from your use of our website, violation of these Terms, or infringement of any third-party rights.
              </p>
            </div>

            {/* Section 11 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">11. Governing Law and Dispute Resolution</h2>
              <div className="space-y-3 text-secondary leading-relaxed">
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles. Any disputes arising from these Terms or your use of our website shall be subject to the exclusive jurisdiction of the courts in [Your City], India.
                </p>
                <p>
                  Before initiating legal proceedings, you agree to attempt to resolve disputes through good-faith negotiation. If a resolution cannot be reached within 30 days, either party may pursue legal remedies.
                </p>
              </div>
            </div>

            {/* Section 12 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">12. Severability</h2>
              <p className="text-secondary leading-relaxed">
                If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect. The invalid provision shall be modified to the minimum extent necessary to make it valid and enforceable.
              </p>
            </div>

            {/* Section 13 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">13. Entire Agreement</h2>
              <p className="text-secondary leading-relaxed">
                These Terms, together with our Privacy Policy, constitute the entire agreement between you and Nova Decorative regarding your use of our website and supersede all prior agreements and understandings.
              </p>
            </div>

            {/* Section 14 */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-4">14. Contact Information</h2>
              <p className="text-secondary leading-relaxed mb-4">
                If you have any questions or concerns about these Terms of Use, please contact us:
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
                By using our website, you acknowledge that you have read, understood, and agree to be bound by these Terms of Use.
              </p>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TermsOfUse;
