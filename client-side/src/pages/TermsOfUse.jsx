import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

function TermsOfUse() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <PageHeader 
        title="Terms of Use" 
        description="Please read these terms carefully before using our services"
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-lg shadow-none md:shadow-md p-6 md:p-8">
          <div className="prose prose-blue max-w-none">
            <p className="text-sm text-gray-500 mb-8">Last Updated: April 8, 2025</p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Acceptance of Terms</h2>
              <p className="mb-4">
                Welcome to ElecTrack. These Terms of Use constitute a legally binding agreement made between you and ElecTrack ("we," "us," or "our"), governing your access to and use of our website and services.
              </p>
              <p className="mb-4">
                By accessing or using our services, you agree to be bound by these Terms of Use. If you do not agree to all the terms and conditions of this agreement, you may not access or use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Services Description</h2>
              <p className="mb-4">
                ElecTrack provides an electricity consumption tracking and management platform that allows users to monitor their electricity usage, manage payments, and report issues. Our services include but are not limited to:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Real-time electricity consumption monitoring</li>
                <li>Payment and subscription management</li>
                <li>Problem reporting and maintenance scheduling</li>
                <li>Usage analytics and insights</li>
                <li>Notifications and alerts</li>
              </ul>
              <p>
                We reserve the right to modify, suspend, or discontinue any part of our services at any time without notice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">3. User Accounts</h2>
              <p className="mb-4">
                To access certain features of our services, you may be required to register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.
              </p>
              <p className="mb-4">
                You are responsible for:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use of your account</li>
              </ul>
              <p>
                We reserve the right to terminate or suspend your account at our sole discretion, without notice, for conduct that we believe violates these Terms of Use or is harmful to other users, us, or third parties, or for any other reason.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">4. User Conduct</h2>
              <p className="mb-4">
                By using our services, you agree not to:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Use our services in any way that violates any applicable law or regulation</li>
                <li>Impersonate or attempt to impersonate us, our employees, another user, or any other person</li>
                <li>Engage in any conduct that restricts or inhibits anyone's use or enjoyment of our services</li>
                <li>Attempt to gain unauthorized access to our systems or user accounts</li>
                <li>Use our services to transmit or distribute malware, viruses, or other malicious code</li>
                <li>Use our services to harvest or collect user information without consent</li>
                <li>Use our services for any commercial solicitation purposes without our prior written consent</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Intellectual Property Rights</h2>
              <p className="mb-4">
                Our services and their entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof) are owned by us, our licensors, or other providers and are protected by copyright, trademark, patent, trade secret, and other intellectual property laws.
              </p>
              <p className="mb-4">
                You are granted a limited, non-exclusive, non-transferable, revocable license to access and use our services for personal, non-commercial purposes. You may not:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of our materials</li>
                <li>Delete or alter any copyright, trademark, or other proprietary rights notices from any content</li>
                <li>Access or use our services for developing a competitive product or service</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Payment Terms</h2>
              <p className="mb-4">
                Certain aspects of our services may require payment. By using our paid services, you agree to pay all fees and charges associated with your account on a timely basis and in accordance with the pricing and payment terms presented to you.
              </p>
              <p className="mb-4">
                We may change our fees and payment terms at any time, and such changes will be posted on our website and/or communicated to you directly. Continued use of our services after such changes constitutes your acceptance of the new fees and payment terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Limitation of Liability</h2>
              <p className="mb-4">
                To the fullest extent permitted by applicable law, we and our affiliates, officers, employees, agents, partners, and licensors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Your access to or use of or inability to access or use our services</li>
                <li>Any conduct or content of any third party on our services</li>
                <li>Any content obtained from our services</li>
                <li>Unauthorized access, use, or alteration of your transmissions or content</li>
              </ul>
              <p>
                In no event shall our total liability to you for all claims exceed the amount paid by you, if any, for accessing or using our services during the twelve (12) months prior to the claim.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">8. Indemnification</h2>
              <p className="mb-4">
                You agree to defend, indemnify, and hold harmless us and our affiliates, officers, directors, employees, agents, partners, and licensors from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms of Use or your use of our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">9. Governing Law and Dispute Resolution</h2>
              <p className="mb-4">
                These Terms of Use shall be governed by and construed in accordance with the laws of Lebanon, without regard to its conflict of law provisions.
              </p>
              <p className="mb-4">
                Any dispute arising out of or relating to these Terms of Use shall be resolved through good faith negotiations. If such negotiations fail, the dispute shall be submitted to binding arbitration in accordance with the rules of the Lebanese Arbitration Center.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">10. Changes to Terms of Use</h2>
              <p className="mb-4">
                We may revise these Terms of Use at any time by updating this page. All changes are effective immediately when we post them and apply to all access to and use of our services thereafter. Your continued use of our services following the posting of revised Terms of Use means that you accept and agree to the changes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">11. Contact Information</h2>
              <p className="mb-4">
                If you have any questions about these Terms of Use, please contact us at:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p>Email: legal@electrackapp.com</p>
                <p>Address: 123 Energy Street, Beirut, Lebanon</p>
                <p>Phone: +961 1 234 567</p>
              </div>
            </section>
          </div>

          <div className="mt-10 text-center">
            <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default TermsOfUse;
