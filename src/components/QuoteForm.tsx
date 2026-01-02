import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, MessageCircle, CheckCircle, AlertCircle } from 'lucide-react';

const INDIAN_LOCATIONS = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands',
  'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi (NCT)',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

const QuoteForm = () => {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<boolean | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    service: '',
    description: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Replace these with your actual EmailJS credentials
    const serviceId = 'YOUR_SERVICE_ID';
    const templateId = 'YOUR_TEMPLATE_ID';
    const publicKey = 'YOUR_PUBLIC_KEY';

    if (form.current) {
      emailjs.sendForm(serviceId, templateId, form.current, publicKey)
        .then(() => {
          setSuccess(true);
          setLoading(false);
          setFormData({ name: '', phone: '', location: '', service: '', description: '' });
        })
        .catch((error) => {
          setSuccess(false);
          setLoading(false);
          console.error('EmailJS Error:', error);
        });
    }
  };

  const sendViaWhatsApp = () => {
    const { name, phone, location, service, description } = formData;

    if (!name || !phone || !location || !service) {
      alert('Please fill in all required fields before sending via WhatsApp.');
      return;
    }

    const message = `*New Quote Request*
Name: ${name}
Phone: ${phone}
Location: ${location}
Service: ${service}
Description: ${description}

Please provide a detailed quote for the above requirements.`;

    const whatsappUrl = `https://wa.me/919666071639?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="">
      <form ref={form} onSubmit={sendEmail} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-xs font-medium text-gray-400 uppercase tracking-wider">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 focus:outline-none transition-all duration-200"
              placeholder="Enter your full name"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="phone" className="block text-xs font-medium text-gray-400 uppercase tracking-wider">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              pattern="[0-9]{10}"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 focus:outline-none transition-all duration-200"
              placeholder="10-digit mobile number"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="location" className="block text-xs font-medium text-gray-400 uppercase tracking-wider">
              Location
            </label>
            <select
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-green-500 focus:ring-1 focus:ring-green-500 focus:outline-none transition-all duration-200 [&>option]:text-black [&>option]:bg-white"
            >
              <option value="" className="text-gray-500">Select State / UT</option>
              <optgroup label="States">
                {INDIAN_LOCATIONS.slice(0, 28).map(location => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Union Territories">
                {INDIAN_LOCATIONS.slice(28).map(location => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="service" className="block text-xs font-medium text-gray-400 uppercase tracking-wider">
              Service Required
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleInputChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-green-500 focus:ring-1 focus:ring-green-500 focus:outline-none transition-all duration-200 [&>option]:text-black [&>option]:bg-white"
            >
              <option value="" className="text-gray-500">Choose service</option>
              <option value="Construction">Construction</option>
              <option value="Interior Design">Interior Design</option>
              <option value="Projects">Complete Projects</option>
              <option value="Renovation">Renovation</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="description" className="block text-xs font-medium text-gray-400 uppercase tracking-wider">
            Project Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={4}
            required
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 focus:outline-none transition-all duration-200 resize-none"
            placeholder="Describe your project requirements, timeline, and any specific details..."
          />
        </div>

        {success === true && (
          <div className="flex items-center space-x-2 text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg p-3">
            <CheckCircle className="h-5 w-5" />
            <span>Quote request sent successfully! We'll contact you within 24 hours.</span>
          </div>
        )}

        {success === false && (
          <div className="flex items-center space-x-2 text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
            <AlertCircle className="h-5 w-5" />
            <span>Error sending request. Please try again or use WhatsApp below.</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3.5 rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-lg shadow-green-500/20"
          >
            <Send className="h-4 w-4" />
            <span>{loading ? 'Sending...' : 'Submit Request'}</span>
          </button>

          <button
            type="button"
            onClick={sendViaWhatsApp}
            className="flex-1 bg-white/5 border border-white/10 text-white px-8 py-3.5 rounded-lg font-medium hover:bg-white/10 transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;