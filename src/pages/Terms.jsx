import React from 'react';
import SEO from '../components/SEO';

const Terms = () => {
    return (
        <div className="pt-24 pb-16 min-h-screen bg-[var(--bg-body)]">
            <SEO title="Terms of Use" description="Read the Terms and Conditions for booking and staying at Senakod Hotel." />
            <div className="container max-w-4xl mx-auto px-4">
                <h1 className="text-4xl font-heading font-bold mb-8 text-[var(--secondary)]">Terms of Use</h1>

                <div className="bg-white p-8 rounded-[var(--radius)] shadow-sm border border-gray-100 space-y-6 text-gray-700 leading-relaxed">
                    <p className="text-sm text-gray-400">Last Updated: December 31, 2025</p>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">1. Introduction</h2>
                        <p>Welcome to Senakod Hotel. These Terms of Use govern your access to and use of our website and services, including room reservations and facility bookings. By accessing or using our services, you agree to be bound by these Terms.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">2. Booking and Reservations</h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>All bookings are subject to availability and acceptance by Senakod Hotel.</li>
                            <li>You must be at least 18 years old to make a reservation.</li>
                            <li>A valid ID is required upon check-in.</li>
                            <li>Payment must be made in full as per the agreed terms at the time of booking or check-in.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">3. Check-in and Check-out</h2>
                        <p>Standard check-in time is from 2:00 PM. Check-out time is by 12:00 PM (noon). Late check-outs may incur additional charges depending on availability.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">4. Cancellation and Refunds</h2>
                        <p>Cancellation policies vary depending on the rate plan selected. Please refer to your booking confirmation for specific details. In general, cancellations made less than 24 hours before arrival may be subject to a cancellation fee equivalent to one night's stay.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">5. User Conduct</h2>
                        <p>Guests are expected to conduct themselves in a respectful manner. Senakod Hotel reserves the right to refuse service or evict guests who engage in prohibited activities, cause disturbances, or damage property.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">6. Limitation of Liability</h2>
                        <p>To the fullest extent permitted by law, Senakod Hotel shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from (a) your access to or use of or inability to access or use the services; (b) any conduct or content of any third party on the services.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">7. Governing Law</h2>
                        <p>These Terms shall be governed by and construed in accordance with the laws of the Republic of Ghana.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-3 text-[var(--secondary)]">8. Contact Us</h2>
                        <p>If you have any questions about these Terms, please contact us at info@senakodhotel.com.</p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Terms;
