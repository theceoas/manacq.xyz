"use client"

import { useState } from "react"

export function ContactPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showThankYou, setShowThankYou] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    company: "",
    website: "",
    companySize: "",
    budget: "",
    services: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    
    // Send to webhook
    try {
      const response = await fetch('https://n8n.srv942568.hstgr.cloud/webhook-test/08de8aa7-05cc-4bc2-b016-89093a2953e4', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
          source: 'Contact Form'
        })
      })
      
      if (response.ok) {
        console.log('Form data sent successfully to webhook')
      } else {
        console.error('Failed to send to webhook:', response.status)
      }
    } catch (error) {
      console.error('Error sending to webhook:', error)
    }
    
    setFormData({ name: "", email: "", role: "", company: "", website: "", companySize: "", budget: "", services: "" })
    setIsModalOpen(false)
    setShowThankYou(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="relative w-full h-screen text-white pointer-events-none">
      <div className="absolute inset-0 flex flex-col p-8 pointer-events-auto">
        {/* Top Section */}
        <div className="flex justify-between items-start">
          {/* Top Left - Headline */}
          <div className="max-w-2xl">
            <h1 
              className="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Accelerate your <span className="text-purple-400">AI adoption</span> journey.
            </h1>
          </div>
          
          {/* Top Right - Logo */}
          <div className="hidden md:flex items-center gap-4">
            <div className="w-8 h-8">
              <svg viewBox="0 0 140 140" fill="none" className="w-full h-full">
                <path d="M18 74 L58 50 L58 90 L18 114 Z" fill="white" />
                <path d="M66 70 L82 60 L82 80 Z" fill="white" />
                <path d="M90 46 L130 22 L130 100 L90 124 Z" fill="white" />
                <path d="M130 22 L130 46 L114 56 L114 32 Z" fill="white" />
              </svg>
            </div>
            <span 
              className="text-xl font-bold"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              MANACQ AI
            </span>
          </div>
        </div>

                {/* Spacer to push bottom content down */}
        <div className="flex-1"></div>

        {/* Bottom Section - All content at bottom */}
        <div className="flex flex-col gap-6">
          {/* Get In Touch Button - Center */}
          <div className="flex justify-center">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 text-sm rounded-full border border-white/20 transition-colors"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Get In Touch
            </button>
          </div>

          {/* Contact and Follow Info - Bottom Row */}
          <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-0">
            {/* Bottom Left - Contact Info */}
            <div className="flex flex-col gap-4">
              <div>
                <h3 
                  className="text-base md:text-lg font-bold mb-2 text-white"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  CONTACT
                </h3>
                <p 
                  className="text-white/70 text-base md:text-lg"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  info@manacq.xyz
                </p>
              </div>
            </div>
            
            {/* Bottom Right - Follow */}
            <div className="text-left md:text-right">
              <h3 
                className="text-base md:text-lg font-bold mb-4 text-white"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                FOLLOW
              </h3>
              <div className="flex flex-col gap-2 items-start md:items-end">
                <p 
                  className="text-white/70 text-base md:text-lg"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  INSTAGRAM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 flex justify-center gap-8">
          <a 
            href="/terms" 
            className="text-white/50 hover:text-white transition-colors text-sm"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            TERMS & CONDITIONS
          </a>
          <a 
            href="/privacy" 
            className="text-white/50 hover:text-white transition-colors text-sm"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            PRIVACY POLICY
          </a>
        </div>
      </div>

      {/* Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex justify-center items-center pointer-events-auto">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          
          {/* Modal Content */}
          <div 
            className={`relative w-[90vw] max-w-2xl bg-white text-black rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto transform transition-all duration-500 ease-out ${
              isModalOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 z-10"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>

            {/* Form */}
            <div className="p-6 pt-16">
              <h2 
                className="text-2xl font-normal mb-8"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Tell us where you're at
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Row - Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label 
                      className="block text-black font-medium mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      What is your name?
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full border-0 border-b border-gray-800 bg-white pb-2 placeholder-gray-500 focus:outline-none focus:border-gray-600"
                      style={{ fontFamily: "var(--font-space-grotesk)", color: "#000000" }}
                    />
                  </div>

                  <div>
                    <label 
                      className="block text-black font-medium mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      What is your email?
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full border-0 border-b border-gray-800 bg-white pb-2 placeholder-gray-500 focus:outline-none focus:border-gray-600"
                      style={{ fontFamily: "var(--font-space-grotesk)", color: "#000000" }}
                    />
                  </div>
                </div>

                {/* Role - Full width */}
                <div>
                  <label 
                    className="block text-black font-medium mb-2"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    What is your role in the company?
                  </label>
                  <input
                    type="text"
                    name="role"
                    placeholder="Enter role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full border-0 border-b border-gray-800 bg-white pb-2 placeholder-gray-500 focus:outline-none focus:border-gray-600"
                    style={{ fontFamily: "var(--font-space-grotesk)", color: "#000000" }}
                  />
                </div>

                {/* Company Name and Website */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label 
                      className="block text-black font-medium mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Enter company name"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full border-0 border-b border-gray-800 bg-white pb-2 placeholder-gray-500 focus:outline-none focus:border-gray-600"
                      style={{ fontFamily: "var(--font-space-grotesk)", color: "#000000" }}
                    />
                  </div>

                  <div>
                    <label 
                      className="block text-black font-medium mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      Company Website
                    </label>
                    <input
                      type="url"
                      name="website"
                      placeholder="https://yourcompany.com"
                      value={formData.website}
                      onChange={handleChange}
                      className="w-full border-0 border-b border-gray-800 bg-white pb-2 placeholder-gray-500 focus:outline-none focus:border-gray-600"
                      style={{ fontFamily: "var(--font-space-grotesk)", color: "#000000" }}
                    />
                  </div>
                </div>

                {/* Company Size and Budget */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label 
                      className="block text-black font-medium mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      Company Size
                    </label>
                    <select
                      name="companySize"
                      value={formData.companySize}
                      onChange={handleChange}
                      className="w-full border-0 border-b border-gray-800 bg-white pb-2 focus:outline-none focus:border-gray-600 appearance-none"
                      style={{ fontFamily: "var(--font-space-grotesk)", color: "#000000" }}
                    >
                      <option value="">Select company size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-500">201-500 employees</option>
                      <option value="501-1000">501-1000 employees</option>
                      <option value="1000+">1000+ employees</option>
                    </select>
                  </div>

                  <div>
                    <label 
                      className="block text-black font-medium mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      Project budget
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full border-0 border-b border-gray-800 bg-white pb-2 focus:outline-none focus:border-gray-600 appearance-none"
                      style={{ fontFamily: "var(--font-space-grotesk)", color: "#000000" }}
                    >
                      <option value="">Select budget range</option>
                      <option value="1k-3k">$1k - $3k</option>
                      <option value="3k-7k">$3k - $7k</option>
                      <option value="7k-15k">$7k - $15k</option>
                      <option value="15k-30k">$15k - $30k</option>
                      <option value="30k+">$30k+</option>
                    </select>
                  </div>
                </div>

                {/* Services */}
                <div>
                  <label 
                    className="block text-black font-medium mb-2"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    What services are you interested in?
                  </label>
                  <select
                    name="services"
                    value={formData.services}
                    onChange={handleChange}
                    className="w-full border-0 border-b border-gray-800 bg-white pb-2 focus:outline-none focus:border-gray-600 appearance-none"
                    style={{ fontFamily: "var(--font-space-grotesk)", color: "#000000" }}
                  >
                    <option value="">Select service</option>
                    <option value="identifying-opportunities">Identifying AI opportunities</option>
                    <option value="educating-team">Educating your team on AI</option>
                    <option value="developing-solutions">Developing custom AI solutions</option>
                  </select>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button
                    type="submit"
                    className="w-full bg-black text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Thank You Dialog */}
      {showThankYou && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 pointer-events-auto">
          <div className="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 
                className="text-2xl font-bold text-black mb-2"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Thank you!
              </h3>
              <p 
                className="text-gray-600"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                We've received your message and will get back to you within 24 hours.
              </p>
            </div>
            <button
              onClick={() => setShowThankYou(false)}
              className="w-full bg-black text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
} 