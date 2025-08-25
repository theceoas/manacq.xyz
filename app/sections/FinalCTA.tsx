"use client"

import type React from "react"

import { useState } from "react"

export function FinalCTA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement contact form submission
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center px-4 z-10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">Accelerate your AI adoption journey.</h2>

        <p className="text-xl text-gray-300 mb-12">From audit to deployment, we build with you.</p>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-12 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 transition-colors"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          <textarea
            name="message"
            placeholder="Tell us about your AI goals..."
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 transition-colors resize-none"
          />
          <button type="submit" className="btn-primary text-lg px-8 py-4">
            Let's Partner Up
          </button>
        </form>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a href="/careers" className="btn-ghost text-lg px-8 py-4">
            Explore careers
          </a>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-12 text-left">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8">
                <svg viewBox="0 0 140 140" fill="none" className="w-full h-full">
                  <path d="M18 74 L58 50 L58 90 L18 114 Z" fill="white" />
                  <path d="M66 70 L82 60 L82 80 Z" fill="white" />
                  <path d="M90 46 L130 22 L130 100 L90 124 Z" fill="white" />
                  <path d="M130 22 L130 46 L114 56 L114 32 Z" fill="white" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg">MANACQ AI</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 text-sm text-gray-400">
              <a href="/terms" className="hover:text-white transition-colors">
                Terms & Conditions
              </a>
              <a href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="mailto:info@manacq.ai" className="hover:text-white transition-colors">
                info@manacq.ai
              </a>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href="#" className="hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
} 