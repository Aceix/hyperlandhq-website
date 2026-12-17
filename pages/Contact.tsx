
import React, { useState } from 'react';
import { Button } from '../components/Button';
import { ChevronDown } from 'lucide-react';
import { SEO } from '../components/SEO';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    industry: '',
    companySize: '',
    budget: '',
    service: '',
    details: '',
    referral: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create mailto link
    const subject = encodeURIComponent(`Business Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Industry: ${formData.industry}\n` +
      `Company Size: ${formData.companySize}\n` +
      `Budget: ${formData.budget}\n` +
      `Service: ${formData.service}\n` +
      `How they heard: ${formData.referral}\n\n` +
      `Project Details:\n${formData.details}`
    );

    window.location.href = `mailto:support@hyperlandhq.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="bg-ground pt-24 pb-16 md:pt-32 md:pb-24 px-6 md:px-12">
      <SEO
        title="Contact | HyperlandHQ"
        description="Talk to HyperlandHQ about software consultancy, an MVP, or a custom web or mobile build."
        path="/contact"
      />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 lg:gap-24">

          {/* Left Column: Info & Founder Card */}
          <div className="lg:col-span-5 reveal">
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold text-ink mb-8 tracking-tight">
              Contact
            </h1>
            <p className="text-lg md:text-xl text-ink-body leading-relaxed mb-12 md:mb-16 max-w-lg">
              Let’s turn your ideas into something powerful—fill out the form to begin.
            </p>

            {/* Contact Details Footer */}
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] reveal stagger-1">
              <p className="text-ink-muted mb-4">Email</p>
              <a href="mailto:support@hyperlandhq.com" className="text-ink break-all">support@hyperlandhq.com</a>
            </div>
          </div>

          {/* Right Column: Interaction Form */}
          <div className="lg:col-span-7 reveal stagger-1">
            <form id="form" onSubmit={handleSubmit} className="space-y-6 scroll-mt-32 md:scroll-mt-40">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="Your name *"
                    required
                    className="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink placeholder:text-ink-muted placeholder:font-medium placeholder:text-xs"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="relative group">
                  <input
                    type="email"
                    placeholder="Business email *"
                    required
                    className="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink placeholder:text-ink-muted placeholder:font-medium placeholder:text-xs"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              {/* Dropdowns */}
              <div className="relative group">
                <select
                  required
                  className="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                >
                  <option value="" disabled>Business industry?*</option>
                  <option value="Tech">Tech</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Finance">Finance</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" size={14} />
              </div>

              <div className="relative group">
                <select
                  required
                  className="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
                  value={formData.companySize}
                  onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                >
                  <option value="" disabled>Company size*</option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="200+">200+</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" size={14} />
              </div>

              <div className="relative group">
                <select
                  required
                  className="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                >
                  <option value="" disabled>What's your total budget for this project?*</option>
                  <option value="< $1k">&lt; $1k</option>
                  <option value="$1k-$5k">$1k-$5k</option>
                  <option value="$5k-$10k">$5k-$10k</option>
                  <option value="$10k+">$10k+</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" size={14} />
              </div>

              <div className="relative group">
                <select
                  required
                  className="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                >
                  <option value="" disabled>What service are you interested in?*</option>
                  <option value="Software consultancy">Software consultancy</option>
                  <option value="Full Product">Full Product</option>
                  <option value="MVP Build">MVP Build</option>
                  <option value="Brand Design/UI/UX">Brand Design/UI/UX</option>
                  <option value="Strategy">Strategy</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" size={14} />
              </div>

              <div className="relative group">
                <textarea
                  placeholder="Tell us more details about your project"
                  className="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink placeholder:text-ink-muted placeholder:font-medium placeholder:text-xs min-h-30 resize-none"
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                />
              </div>

              <div className="relative group">
                <select
                  required
                  className="w-full bg-ground-cool border-b border-line-strong py-4 px-4 focus:outline-none focus:border-ink transition-all text-ink appearance-none text-xs font-medium cursor-pointer"
                  value={formData.referral}
                  onChange={(e) => setFormData({ ...formData, referral: e.target.value })}
                >
                  <option value="" disabled>How did you hear about us?*</option>
                  <option value="Twitter">Twitter</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="Referral">Referral</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" size={14} />
              </div>

              <div className="pt-8">
                <Button
                  type="submit"
                  className="w-full bg-inverse text-on-inverse font-bold py-5 rounded-lg hover:bg-inverse-hover transition-all text-[10px] uppercase tracking-[0.2em]"
                >
                  Contact us
                </Button>
                <p className="mt-4 text-[9px] text-ink-muted leading-relaxed max-w-sm">
                  By clicking Contact us, you agree to the HyperlandHQ Privacy Policy and consent to the processing of your personal data.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
