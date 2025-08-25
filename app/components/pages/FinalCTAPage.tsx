"use client"

import { useState } from "react"

export function FinalCTAPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Final CTA Form submitted:", formData)
    alert("Thank you! We'll be in touch soon to discuss your AI journey.")
    setFormData({ name: "", email: "", company: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="relative w-full h-screen flex items-center justify-center pointer-events-none">
      <div className="max-w-4xl mx-auto text-center px-4 pointer-events-auto">
        <h2 
          className="text-4xl md:text-6xl font-normal mb-6"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          <span className="text-white/90 silver-text" data-text="Ready to accelerate your AI adoption?">Ready to accelerate your AI adoption?</span>
        </h2>
        
        <p 
          className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-normal silver-text"
          data-text="Let's build something amazing together. Get in touch and we'll help you navigate the AI landscape."
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          Let's build something amazing together. Get in touch and we'll help you navigate the AI landscape.
        </p>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 transition-colors"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 transition-colors"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            />
          </div>
          <input
            type="text"
            name="company"
            placeholder="Company name"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 transition-colors"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          />
          <textarea
            name="message"
            placeholder="Tell us about your AI goals and challenges..."
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 transition-colors resize-none"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          />
          <button 
            type="submit" 
            className="btn-primary text-lg px-8 py-4 w-full md:w-auto font-normal"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Start Your AI Journey
          </button>
        </form>

        <div 
          className="text-sm text-white/50 font-normal silver-text"
          data-text="© 2024 MANACQ AI. All rights reserved."
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          <p>© 2024 MANACQ AI. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms</a>
            <a href="/careers" className="hover:text-white transition-colors">Careers</a>
          </div>
        </div>
      </div>
    </div>
  )
} 