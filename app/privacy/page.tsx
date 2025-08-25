"use client"

export default function Privacy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-center">Privacy Policy</h1>
        <p className="text-gray-400 text-center mb-12">Effective date: August 11, 2025</p>
        
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <p>
            MANACQ AI ("we", "us", "our") provides automation tools including an Instagram/WhatsApp sales assistant ("Service"). This policy describes how we collect, use, and protect information when you interact with our Service, including via Instagram Direct Messages and the Instagram Graph API.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Information We Collect</h2>
            <ul className="space-y-3 list-disc list-inside">
              <li>Message content and metadata you send to our connected Instagram/WhatsApp accounts (e.g., text, timestamps, Instagram-scoped user IDs). If you send images, we may receive attachment metadata; we do not process image contents unless expressly required to provide the Service.</li>
              <li>Account information shared by Meta's APIs with permission (e.g., business account ID, linked Page ID).</li>
              <li>Operational data such as logs, webhook delivery events, and error traces for reliability and security.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">How We Use Information</h2>
            <ul className="space-y-3 list-disc list-inside">
              <li>To read and respond to messages you send to our business account.</li>
              <li>To operate, maintain, and improve the Service and user experience.</li>
              <li>To detect, prevent, and address fraud, abuse, and technical issues.</li>
              <li>To comply with legal obligations and platform (Meta) policies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Legal Basis</h2>
            <p>
              We process data as necessary to perform a contract (provide requested support/sales assistance), based on our legitimate interests in operating the Service, and to comply with applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Sharing</h2>
            <p>
              We do not sell personal data. We may share information with service providers that help us operate the Service (e.g., hosting, analytics) under confidentiality and data-processing terms, or when required by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Data Retention</h2>
            <p>
              We retain data only as long as needed for the purposes above or as required by law. We may anonymize or aggregate data for analytics.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Security</h2>
            <p>
              We use reasonable technical and organizational measures to protect information. No method of transmission or storage is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">International Transfers</h2>
            <p>
              Your information may be processed in countries outside your own. Where required, we apply appropriate safeguards.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Your Rights</h2>
            <p>
              Depending on your location, you may have rights to access, correct, delete, or restrict processing of your information. To exercise these rights, contact us at{" "}
              <a href="mailto:asofficial001@yahoo.com" className="text-blue-400 hover:text-blue-300">
                asofficial001@yahoo.com
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Children</h2>
            <p>
              The Service is not directed to children under 13 (or the relevant age in your jurisdiction). We do not knowingly collect personal data from children.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Third-Party Platforms</h2>
            <p>
              Our Service connects to Meta platforms (Instagram/Facebook). Your use of those platforms is governed by their terms and policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Changes</h2>
            <p>
              We may update this policy from time to time. We will post the new policy with an updated "Effective date".
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Contact</h2>
            <div>
              <p className="font-semibold">MANACQ AI</p>
              <a href="mailto:asofficial001@yahoo.com" className="text-blue-400 hover:text-blue-300">
                asofficial001@yahoo.com
              </a>
            </div>
          </section>
        </div>

        <div className="mt-12 text-center">
          <a 
            href="/" 
            className="inline-block bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  )
} 