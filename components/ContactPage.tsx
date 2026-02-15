
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Validates and sends the form data to the "contacts" collection in Firestore
      await addDoc(collection(db, "contacts"), {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        timestamp: serverTimestamp()
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      console.error("Error adding document: ", err);
      setError("Failed to send your inquiry. Please ensure you have configured your Firestore rules or try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <div className="relative h-[40vh] bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00084d] to-blue-900 opacity-90"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-blue-100 text-xl">We are ready to discuss your next industrial project.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Form */}
          <div className="lg:w-2/3">
            {submitted ? (
              <div className="bg-green-50 border border-green-100 rounded-3xl p-12 text-center animate-in fade-in zoom-in duration-500">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-3xl font-bold text-[#00084d] mb-4">Inquiry Received</h2>
                <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                  Thank you for reaching out to SRET. Our engineering team has received your message and will respond within 24 business hours.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="bg-[#00084d] text-white px-10 py-4 rounded-full font-bold hover:bg-blue-900 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-[#00084d] mb-8">Send us a message</h2>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-xl text-sm border border-red-100">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">Full Name</label>
                      <input 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        type="text" 
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">Email Address</label>
                      <input 
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        type="email" 
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" 
                        placeholder="john@example.com" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">Subject</label>
                    <input 
                      required
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      type="text" 
                      className="w-full bg-gray-50 border border-gray-200 px-4 py-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" 
                      placeholder="Equipment Inquiry" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">Your Message</label>
                    <textarea 
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6} 
                      className="w-full bg-gray-50 border border-gray-200 px-4 py-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none" 
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex items-center gap-3 bg-[#00084d] text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-blue-900 transition-all shadow-xl shadow-blue-900/20 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <Loader2 className="animate-spin" size={24} />
                    ) : (
                      <Send size={20} />
                    )}
                    {isSubmitting ? "Processing..." : "Send Inquiry"}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Contact Details */}
          <div className="lg:w-1/3">
            <div className="space-y-12">
              <div>
                <h3 className="text-xl font-bold text-[#00084d] mb-6 border-l-4 border-green-500 pl-4 uppercase tracking-wider">Office Location</h3>
                <div className="flex items-start space-x-4 text-gray-600">
                  <MapPin className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                  <p className="leading-relaxed">B34# Jinlian Dreamworks Park No. 189-34 Jinzi Street, Hunnan District, Shenyang, Liaoning Province, China</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#00084d] mb-6 border-l-4 border-green-500 pl-4 uppercase tracking-wider">Contact Info</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 text-gray-600">
                    <Phone className="text-blue-600 flex-shrink-0" size={20} />
                    <span>8618704084761</span>
                  </div>
                  <div className="flex items-center space-x-4 text-gray-600">
                    <Mail className="text-blue-600 flex-shrink-0" size={20} />
                    <span>customer@sret-equipment.com</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#00084d] mb-6 border-l-4 border-green-500 pl-4 uppercase tracking-wider">Working Hours</h3>
                <div className="flex items-start space-x-4 text-gray-600">
                  <Clock className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p>Monday - Friday: 09:00 - 18:00 (CST)</p>
                    <p>Saturday: 09:00 - 12:00 (CST)</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
