export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F7F9FA] pt-32 pb-24 text-vhan-navy">
      <div className="max-w-[800px] mx-auto px-6 md:px-12 bg-white p-12 md:p-16 shadow-lg border border-[#DCE3E8]/50 rounded-sm">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Privacy Policy</h1>
        <p className="text-sm text-vhan-steel font-bold tracking-widest uppercase mb-12">Last Updated: August 2026</p>
        
        <div className="space-y-8 text-[#55738F] font-medium leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">1. Introduction</h2>
            <p>
              VHAN Enterprises LLP ("we," "our," or "us") operates the Energy Tech Solutions ("ETS") website and related industrial engineering services. This Privacy Policy outlines how we collect, use, and protect your enterprise data. We are committed to maintaining the highest standards of data security, reflecting the rigorous safety protocols we apply to our physical engineering projects.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">2. Information Collection</h2>
            <p className="mb-4">
              As a B2B engineering and infrastructure provider, we collect information primarily related to your business operations:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Contact information (name, corporate email, phone number, company name).</li>
              <li>Operational data provided during consultations (facility size, energy load, existing infrastructure).</li>
              <li>Telemetry and energy consumption data collected by our installed digital sustainability platforms (if applicable to your service agreement).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">3. Data Usage & Security</h2>
            <p>
              Your data is utilized strictly to architect, engineer, and optimize your energy solutions. We do not sell corporate data to third parties. All telemetry data transmitted from our physical hardware to our cloud infrastructure is encrypted using AES-256 standards, ensuring mission-critical operational security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-vhan-navy tracking-tight mb-4">4. Contact Information</h2>
            <p>
              For any privacy-related inquiries or to request a data audit, please contact our compliance team at:
              <br /><br />
              <strong>VHAN Enterprises LLP</strong><br />
              Madurai North<br />
              Madurai, Tamil Nadu<br />
              India<br />
              <a href="mailto:compliance@vhanenergy.com" className="text-vhan-accent hover:underline">compliance@vhanenergy.com</a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
