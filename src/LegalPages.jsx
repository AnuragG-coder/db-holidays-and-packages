
import React from "react";
import "./LegalPages.css";

const EMAIL = "enquiry.dbholidays@gmail.com";
const OFFICE_MAP = "https://maps.app.goo.gl/Rj1W96b5AZC2KvjX6";
const WHATSAPP = "https://wa.me/918218561662";

function LegalContact() {
  return (
    <section className="legal-contact">
      <h2>Contact & Customer Support</h2>
      <p><strong>Business:</strong> DB Holidays and Packages</p>
      <p>
        <strong>Email:</strong>{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p>
        <strong>WhatsApp:</strong>{" "}
        <a href={WHATSAPP} target="_blank" rel="noreferrer">
          +91 82185 61662
        </a>
      </p>
      <p>
        <strong>Office Location:</strong>{" "}
        <a href={OFFICE_MAP} target="_blank" rel="noreferrer">
          View Office on Google Maps
        </a>
      </p>
      <p>
        For complaints, privacy requests and booking-related concerns,
        please contact us using the details above.
      </p>
    </section>
  );
}

export function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <a href="/" className="legal-back">← Back to Home</a>

      <span className="legal-eyebrow">DB HOLIDAYS AND PACKAGES</span>
      <h1>Privacy Policy</h1>
      <p className="legal-updated">
        Effective Date: December 25, 2026
      </p>

      <p>
        DB Holidays and Packages respects your privacy.
        This Privacy Policy explains how we collect, use,
        store and protect personal information when you
        visit our website, submit an enquiry or communicate
        with our team.
      </p>

      <h2>1. Information We Collect</h2>
      <p>We may collect the following information:</p>
      <ul>
        <li>Name and mobile number.</li>
        <li>Email address, if provided.</li>
        <li>Preferred destination and travel dates.</li>
        <li>Number of travellers and trip preferences.</li>
        <li>Additional information voluntarily provided in enquiries.</li>
        <li>Booking and payment-related details where required.</li>
      </ul>

      <h2>2. Purpose of Collecting Information</h2>
      <p>We use your information for legitimate business purposes, including:</p>
      <ul>
        <li>Responding to travel enquiries.</li>
        <li>Preparing quotations and customised itineraries.</li>
        <li>Coordinating hotel, transport and tour arrangements.</li>
        <li>Processing and managing confirmed bookings.</li>
        <li>Providing customer support and important travel updates.</li>
        <li>Meeting applicable legal and regulatory obligations.</li>
      </ul>

      <h2>3. WhatsApp Communication</h2>
      <p>
        Our website may open WhatsApp with your enquiry details
        pre-filled. You must review and press Send in WhatsApp
        to transmit the message. Information sent through
        WhatsApp is also subject to WhatsApp's own privacy
        policies and terms.
      </p>

      <h2>4. Sharing of Information</h2>
      <p>
        We do not sell personal information to third parties.
        Where necessary to provide requested travel services,
        relevant information may be shared with hotels,
        airlines, transport operators, tour providers and
        other authorised service partners.
      </p>

      <h2>5. Third-Party Services</h2>
      <p>
        Our website may use third-party services such as
        Google Maps, WhatsApp and website hosting providers.
        These services may process information under their
        respective privacy policies. We are not responsible
        for independent third-party privacy practices.
      </p>

      <h2>6. Data Security</h2>
      <p>
        We take reasonable technical and organisational
        measures to protect personal information against
        unauthorised access, misuse, loss or disclosure.
        However, no method of electronic transmission or
        storage can be guaranteed to be completely secure.
      </p>

      <h2>7. Data Retention</h2>
      <p>
        We retain information only for as long as reasonably
        necessary for the purposes explained in this policy,
        including booking management, customer support,
        accounting and applicable legal requirements.
      </p>

      <h2>8. Your Privacy Rights</h2>
      <p>
        Subject to applicable law, you may request access to,
        correction of or deletion of personal information
        held by us. You may also withdraw consent where
        processing is based on consent. Some information
        may need to be retained where legally required.
      </p>

      <h2>9. Children's Information</h2>
      <p>
        Our website is intended for general travel enquiries.
        Where personal information of children is required
        for travel arrangements, it should be provided by
        their parent or lawful guardian in accordance with
        applicable law.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy when our services
        or applicable legal requirements change. Updated
        versions will be published on this page.
      </p>

      <LegalContact />
    </main>
  );
}

export function TermsConditions() {
  return (
    <main className="legal-page">
      <a href="/" className="legal-back">← Back to Home</a>

      <span className="legal-eyebrow">DB HOLIDAYS AND PACKAGES</span>
      <h1>Terms &amp; Conditions</h1>
      <p className="legal-updated">
        Effective Date: December 25, 2026
      </p>

      <p>
        These Terms and Conditions govern your use of the
        DB Holidays and Packages website and the travel
        enquiry and booking services offered by us.
        By proceeding with a booking, you agree to the
        applicable terms communicated to you.
      </p>

      <h2>1. Travel Enquiries</h2>
      <p>
        Submitting an enquiry through our website or WhatsApp
        does not constitute a confirmed booking. All enquiries
        are subject to availability, quotation and confirmation
        by our team.
      </p>

      <h2>2. Booking Confirmation</h2>
      <p>
        A booking is confirmed only after the itinerary,
        inclusions, exclusions, total price, payment schedule
        and applicable cancellation terms have been communicated
        and accepted, and the required payment has been received
        and acknowledged by our team.
      </p>

      <h2>3. Package Prices and Inclusions</h2>
      <p>
        Prices may vary depending on travel dates, season,
        availability, hotel category, transport and supplier
        rates. The final written quotation will specify the
        package inclusions, exclusions and applicable charges.
      </p>

      <h2>4. Advance Payment and Balance Payment</h2>
      <p>
        Advance payment requirements and balance payment
        deadlines will be communicated before booking
        confirmation. Customers should verify payment
        instructions with our authorised team before
        transferring money.
      </p>

      <h2>5. Cancellation by Customer</h2>
      <p>
        Customers must submit cancellation requests through
        our official business email or WhatsApp. Cancellation
        charges are calculated using the scheduled departure
        date and the advance booking payment actually received.
      </p>

      <div className="legal-highlight">
        <h3>Cancellation &amp; Refund Schedule</h3>

        <p>
          <strong>More than 15 days before departure:</strong>
          0% cancellation charge. 100% of the advance payment
          is refundable.
        </p>

        <p>
          <strong>5 to 15 days before departure:</strong>
          75% of the advance payment is the scheduled
          cancellation charge. The remaining 25% is refundable.
        </p>

        <p>
          <strong>Within the last 4 days before departure:</strong>
          100% of the advance payment is the scheduled
          cancellation charge. No balance of the advance
          payment is refundable under this schedule.
        </p>

        <p>
          The above percentages apply to the advance payment
          received, not automatically to the entire package price.
        </p>

        <p>
          These are the disclosed scheduled charges and are
          subject to applicable consumer protection law.
          Any amount retained must be legally permissible
          and reasonably supportable by non-recoverable
          booking costs, supplier cancellation charges or
          other genuine losses. Any excess amount not
          lawfully retainable will be refunded.
        </p>
      </div>

      <h2>6. Cancellation by Our Company</h2>
      <p>
        If DB Holidays and Packages cancels a confirmed
        booking for reasons within our control, we will
        communicate the available alternatives or refund
        the amount payable under the applicable booking
        terms and law. We will not impose a customer
        cancellation charge in such a case.
      </p>

      <h2>7. Changes to Bookings</h2>
      <p>
        Requests to change travel dates, destinations,
        traveller details or hotel and transport arrangements
        are subject to availability. Additional supplier
        charges or fare differences may apply and will be
        communicated before acceptance.
      </p>

      <h2>8. Refund Processing</h2>
      <p>
        Approved refunds will ordinarily be processed through
        the original payment method where feasible. The
        processing period may depend on banks, payment
        providers and travel suppliers. Any applicable
        refund deduction will be communicated with its basis.
      </p>

      <h2>9. Hotels, Airlines and Other Suppliers</h2>
      <p>
        Some travel services are delivered by independent
        third-party suppliers. Their specific terms,
        availability conditions and cancellation policies
        may apply where clearly disclosed before booking
        confirmation. We will communicate relevant
        non-refundable conditions before accepting payment.
      </p>

      <h2>10. Traveller Responsibilities</h2>
      <p>
        Travellers are responsible for providing accurate
        personal and travel details and carrying valid
        identification, passports, visas, permits and other
        documents required for their journey.
      </p>

      <h2>11. Delays and Unforeseen Circumstances</h2>
      <p>
        Weather conditions, natural disasters, government
        restrictions, strikes, public emergencies and other
        circumstances beyond reasonable control may affect
        travel arrangements. We will make reasonable efforts
        to communicate changes and assist with alternatives.
        Refunds and adjustments will be handled according
        to applicable law and supplier terms.
      </p>

      <h2>12. Website Information</h2>
      <p>
        Images, itineraries and package descriptions are
        indicative unless expressly confirmed in writing.
        Customers should verify final inclusions, dates,
        prices and availability before making payment.
      </p>

      <h2>13. Consumer Rights</h2>
      <p>
        Nothing in these Terms is intended to exclude or
        restrict any rights or remedies that consumers
        are entitled to under applicable Indian law.
      </p>

      <h2>14. Governing Law and Disputes</h2>
      <p>
        These Terms are governed by the laws of India.
        Consumer disputes may be taken to the appropriate
        authority or Consumer Commission in accordance
        with applicable law. Nothing here restricts a
        consumer's statutory right to seek legal remedies.
      </p>

      <h2>15. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time.
        The version applicable to a booking will be the
        version disclosed and accepted at the time of
        that booking, subject to applicable law.
      </p>

      <LegalContact />
    </main>
  );
}

export function CancellationPolicy() {
  return (
    <main className="legal-page">
      <a href="/" className="legal-back">← Back to Home</a>

      <span className="legal-eyebrow">DB HOLIDAYS AND PACKAGES</span>
      <h1>Cancellation &amp; Refund Policy</h1>
      <p className="legal-updated">
        Effective Date: December 25, 2026
      </p>

      <p>
        This policy explains cancellation charges and
        refunds for confirmed bookings made with
        DB Holidays and Packages.
      </p>

      <h2>Customer Cancellation Schedule</h2>

      <div className="legal-highlight">
        <p>
          <strong>More than 15 days before departure:</strong>
          0% cancellation charge; 100% of advance refundable.
        </p>
        <p>
          <strong>5–15 days before departure:</strong>
          75% of advance payment as scheduled charge;
          25% refundable.
        </p>
        <p>
          <strong>0–4 days before departure:</strong>
          100% of advance payment as scheduled charge;
          no advance balance refundable.
        </p>
      </div>

      <h2>How Charges Are Calculated</h2>
      <p>
        The percentages above are calculated on the advance
        booking amount actually received by us, not on the
        full package value, unless a separate, clearly
        disclosed supplier charge applies.
      </p>

      <p>
        Cancellation charges remain subject to applicable
        Indian law. We will consider genuine, documented
        non-recoverable supplier costs and actual losses.
        Any amount that cannot lawfully be retained will
        be refunded.
      </p>

      <h2>How to Cancel</h2>
      <p>
        Send your cancellation request to our official
        email or WhatsApp number. Include your name,
        booking reference, travel date and cancellation
        request. Please retain our acknowledgement.
      </p>

      <h2>Refunds</h2>
      <p>
        Eligible refunds will be processed through the
        original payment method where feasible. Bank,
        payment provider or supplier processing time
        may affect when the amount appears in your account.
      </p>

      <h2>Supplier-Specific Charges</h2>
      <p>
        Flights, hotels, permits and other services may
        have separate non-refundable conditions. Any
        additional applicable conditions must be disclosed
        before the booking is confirmed.
      </p>

      <h2>Cancellation by DB Holidays and Packages</h2>
      <p>
        If we cancel a confirmed booking, we will inform
        the customer and provide the applicable refund
        or alternatives in accordance with the booking
        terms and applicable law.
      </p>

      <LegalContact />
    </main>
  );
}
