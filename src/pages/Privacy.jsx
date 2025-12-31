import React from 'react';
import SEO from '../components/SEO';

const Privacy = () => {
    return (
        <div className="pt-24 pb-16 min-h-screen bg-[var(--bg-body)]">
            <SEO title="Privacy Policy" description="How Senakod Hotel collects, uses, and protects your personal information." />
            <div className="container max-w-4xl mx-auto px-4">
                <h1 className="text-4xl font-heading font-bold mb-8 text-[var(--secondary)]">Privacy Policy</h1>

                <div className="bg-white p-8 rounded-[var(--radius)] shadow-sm border border-gray-100 space-y-6 text-gray-700 leading-relaxed">
                    <p className="text-sm text-gray-400">Last Updated: December 31, 2025</p>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">1. Introduction</h2>
                        <p>Senakod Hotel ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or stay at our hotel.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">2. Information We Collect</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Personal Identification Information:</strong> Name, email address, phone number, and ID/passport details provided during booking or check-in.</li>
                            <li><strong>Payment Information:</strong> Credit card details, billing address, and transaction history.</li>
                            <li><strong>Usage Data:</strong> Information on how you use our website, including IP address, browser type, and pages visited (via cookies).</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">3. How We Use Your Information</h2>
                        <p>We use your data to:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-2">
                            <li>Process reservations and payments.</li>
                            <li>Provide customer support and respond to inquiries.</li>
                            <li>Send administrative information, such as booking confirmations and updates to our policies.</li>
                            <li>Improve our website and services through analytics.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">4. Data Security</h2>
                        <p>We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no data transmission over the Internet is 100% secure.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">5. Sharing of Information</h2>
                        <p>We do not sell or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website or conducting our business, provided they agree to keep this information confidential.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">6. Your Rights</h2>
                        <p>You have the right to access, correct, or delete your personal data held by us. If you wish to exercise these rights, please contact us.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">7. Contact Us</h2>
                        <p>For any privacy-related inquiries, please contact us at info@senakodhotel.com.</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
