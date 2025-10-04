import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { supabase, type ContactSubmission } from '../lib/supabase';
import { Language } from '../hooks/useLanguage';
import { translations } from '../translations';

interface ContactProps {
  language: Language;
}

export const Contact: React.FC<ContactProps> = ({ language }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const submission: ContactSubmission = {
        name: formData.name,
        email: formData.email,
        company: formData.company || null,
        message: formData.message
      };

      const { error } = await supabase
        .from('contact_submissions')
        .insert([submission]);

      if (error) {
        throw error;
      }

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 px-6 relative z-10 text-center">
      <div className="max-w-7xl mx-auto text-center">
        <div className="text-center mb-16 flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight text-center">
            {t.contact.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">{t.contact.title.split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto text-center">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="flex justify-center">
          {/* Contact Form */}
          <div className="relative mx-auto max-w-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/10 to-blue-600/10 rounded-3xl blur-xl"></div>
            <div className="relative bg-black/40 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-8 text-center">
              <h3 className="text-white font-bold text-2xl mb-8 tracking-wide text-center">{t.contact.formTitle}</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6 text-center">
                {submitStatus === 'success' && (
                  <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6">
                    <p className="text-green-400 text-sm">
                      {t.contact.success}
                    </p>
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
                    <p className="text-red-400 text-sm">
                      {t.contact.error}
                    </p>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder={t.contact.form.name}
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black/20 border border-purple-500/20 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none transition-colors duration-300"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder={t.contact.form.email}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black/20 border border-purple-500/20 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none transition-colors duration-300"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <input
                    type="text"
                    name="company"
                    placeholder={t.contact.form.company}
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black/20 border border-purple-500/20 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none transition-colors duration-300"
                  />
                </div>
                
                <div>
                  <textarea
                    name="message"
                    placeholder={t.contact.form.message}
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 bg-black/20 border border-purple-500/20 rounded-xl text-white placeholder-gray-400 focus:border-purple-500/50 focus:outline-none transition-colors duration-300 resize-none"
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold text-sm tracking-widest rounded-full hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 flex items-center justify-center space-x-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? t.contact.form.submitting : t.contact.form.submit}</span>
                  <Send className={`w-4 h-4 transition-transform duration-300 ${isSubmitting ? 'animate-pulse' : 'group-hover:translate-x-1'}`} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};