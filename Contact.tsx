import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Landmark } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMsg("");
    }, 2000);
  };

  return (
    <div id="contact-page" className="pt-24 min-h-screen relative overflow-hidden pb-12">
      <div className="absolute top-1/10 right-1/4 w-96 h-96 bg-purple-950/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center space-x-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 text-xs font-mono text-indigo-400">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Contact Luxora Support</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Connect with Our <span className="text-gradient">Engineering Hub</span>
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Need support regarding custom employer APIs, institutional onboarding, or resume indexing algorithms? Log a query below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Office coordinates info card */}
          <div className="md:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-6 border border-white/5 space-y-6">
              <h3 className="font-display font-semibold text-base text-white border-b border-white/5 pb-2">India Headquarters</h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Office Coordinates</p>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      Luxora AI Labs, 4th Floor, Nexus Block,<br />
                      100 Feet Road, Indiranagar,<br />
                      Bengaluru, Karnataka - 560038
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 pt-2 border-t border-white/5">
                  <Mail className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Digital Mailbox</p>
                    <p className="text-xs sm:text-sm text-gray-300">support@luxora-ai.io</p>
                    <p className="text-[10px] text-gray-500">Fast-response developer tier</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 pt-2 border-t border-white/5">
                  <Phone className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Telephone Terminal</p>
                    <p className="text-xs sm:text-sm text-gray-300">+91 80 4455 9900</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                  <div>
                    <h3 className="font-display font-semibold text-white text-base">Message Transmitted</h3>
                    <p className="text-gray-400 text-xs mt-1">Our customer experience engineers will evaluate your query and reach out shortly.</p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-indigo-400 hover:text-white font-semibold underline"
                  >
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2.5 px-4 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2.5 px-4 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      placeholder="jane.doe@email.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-gray-400 uppercase tracking-wider block">Inquiry Message</label>
                    <textarea
                      required
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      className="w-full h-32 bg-white/5 border border-white/10 text-white rounded-xl p-4 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                      placeholder="Outline details regarding your inquiries here..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-3 rounded-xl transition-all shadow-md text-sm flex items-center justify-center space-x-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Query Ticket</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
