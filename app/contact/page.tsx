'use client';

import { useState, useEffect } from 'react';
import Button from '@/components/Button';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 4000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, phone: true, email: true, message: true });

    // Check empty fields
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      return;
    }

    setLoading(true);
    setSuccess('');
    setError('');

    try {
      const res = await fetch('http://localhost:8000/api/contact-submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(data.message || 'Message sent successfully!');
        setFormData({ name: '', phone: '', email: '', message: '' });
        setTouched({});
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Failed to connect to server. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFocus = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: false }));
  };

  const fieldError = (field: string) => touched[field] && !formData[field as keyof typeof formData];

  return (
    <div className="min-h-screen bg-white relative">
      {/* Toast Notification (top right) */}
      {success && (
        <div className="fixed top-6 right-6 z-50 animate-slide-in">
          <div className="px-5 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 bg-green-50 border border-green-200 text-green-700">
            <span>✓</span>
            <span>{success}</span>
          </div>
        </div>
      )}
      {error && (
        <div className="fixed top-6 right-6 z-50 animate-slide-in">
          <div className="px-5 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 bg-red-50 border border-red-200 text-red-700">
            <span>✕</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Hero Section with padding */}
      <section className="px-4 md:px-8 pt-4 md:pt-6">
        <div className="bg-[#0a1e5e] text-white rounded-2xl py-16 md:py-24 px-6 md:px-12">
          <div className="max-w-5xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              We Are Ready to Help You
            </h1>
            <p className="text-sm md:text-base text-blue-200 max-w-2xl leading-relaxed">
              We are committed to delivering reliable and high-quality solutions tailored to your needs. Our team is ready to provide professional support,
              ensuring every process runs smoothly, efficiently, and with the highest standards of service. Your satisfaction is our priority.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Contact Information
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed text-sm md:text-base">
                Feel free to reach out to us through any of the following channels. We're here to assist you with any inquiries or support you may need.
              </p>

              <div className="space-y-5">

                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-1">Email</h3>
                  <a href="mailto:zakyym@gmail.com" className="text-gray-500 hover:text-blue-600 underline text-sm">
                    zakyym@gmail.com
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-1">Phone</h3>
                  <a href="tel:+6281283472717" className="text-gray-500 hover:text-blue-600 underline text-sm">
                    +62 812-8347-2717
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-1">WhatsApp</h3>
                  <a href="https://wa.me/6281283472717" className="text-gray-500 hover:text-blue-600 underline text-sm">
                    +62 812-8347-2717
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">
                    Name <span className="text-red-500">(*)</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus('name')}
                    placeholder="e.g. John Doe"
                    className={`w-full px-4 py-4 border rounded-xl focus:ring-0 outline-none transition text-sm text-black placeholder-gray-400 ${
                      fieldError('name') ? 'border-red-500 bg-red-50 focus:border-red-500' : 'border-gray-200 focus:border-blue-600'
                    }`}
                  />
                  {fieldError('name') && <p className="text-red-500 text-xs mt-1">Name is Required.</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2">
                    Phone Number <span className="text-red-500">(*)</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => handleFocus('phone')}
                    placeholder="e.g. 081234567890"
                    className={`w-full px-4 py-4 border rounded-xl focus:ring-0 outline-none transition text-sm text-black placeholder-gray-400 ${
                      fieldError('phone') ? 'border-red-500 bg-red-50 focus:border-red-500' : 'border-gray-200 focus:border-blue-600'
                    }`}
                  />
                  {fieldError('phone') && <p className="text-red-500 text-xs mt-1">Phone Number is Required.</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                    Email <span className="text-red-500">(*)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email')}
                    placeholder="e.g. john@example.com"
                    className={`w-full px-4 py-4 border rounded-xl focus:ring-0 outline-none transition text-sm text-black placeholder-gray-400 ${
                      fieldError('email') ? 'border-red-500 bg-red-50 focus:border-red-500' : 'border-gray-200 focus:border-blue-600'
                    }`}
                  />
                  {fieldError('email') && <p className="text-red-500 text-xs mt-1">Email is Required.</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
                    Message <span className="text-red-500">(*)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => handleFocus('message')}
                    placeholder="e.g. I would like to inquire about..."
                    rows={4}
                    className={`w-full px-4 py-4 border rounded-xl focus:ring-0 outline-none transition resize-none text-sm text-black placeholder-gray-400 ${
                      fieldError('message') ? 'border-red-500 bg-red-50 focus:border-red-500' : 'border-gray-200 focus:border-blue-600'
                    }`}
                  />
                  {fieldError('message') && <p className="text-red-500 text-xs mt-1">Message is Required.</p>}
                </div>

                <div className="pt-2">
                  <Button
                    text={loading ? "Sending..." : "Submit Message"}
                    onClick={() => {
                      const form = document.querySelector('form');
                      if (form) form.requestSubmit();
                    }}
                    size="medium"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
