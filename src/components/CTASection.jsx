import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader } from "@googlemaps/js-api-loader";

import {
  X,
  Mail,
  Phone,
  Briefcase,
  Send,
  User,
  Smartphone,
  Building2,
  Globe,
  ArrowRight,
  Calendar,
  Clock,
  MessageSquare,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import DatePicker from "./ui/DatePicker";

const CtaSection = ({ isOpen, onClose, onOpenPrivacy }) => {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    mobile: "",
    consultationType: "individual",
    demoSlot1: { date: null, time: "" },
    demoSlot2: { date: null, time: "" },
    demoSlot3: { date: null, time: "" },
    query: "",
    whatsappConsent: false,
    privacyPolicyConsent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [mapError, setMapError] = useState(false);
  const [isMapLoading, setIsMapLoading] = useState(true);

  const timeSlots = ["08:00 - 11:00", "11:00 - 14:00", "14:00 - 17:00"];

  const mapRef = useRef(null);

  const center = {
    lat: 18.5636803,
    lng: 73.8137703,
  };

  useEffect(() => {
    if (!isOpen) return;

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      console.error("Google Maps API key is missing. Check your .env file.");
      setMapError(true);
      setIsMapLoading(false);
      return;
    }

    const loader = new Loader({
      apiKey,
      version: "weekly",
    });

    loader
      .load()
      .then(() => {
        if (!mapRef.current || !window.google) return;

        const map = new window.google.maps.Map(mapRef.current, {
          center,
          zoom: 20,
          disableDefaultUI: false,
          styles: [
            {
              featureType: "all",
              elementType: "geometry",
              stylers: [{ color: "#f8fafc" }],
            },
            {
              featureType: "water",
              elementType: "geometry",
              stylers: [{ color: "#e2e8f0" }],
            },
            {
              featureType: "road",
              elementType: "geometry",
              stylers: [{ color: "#ffffff" }],
            },
          ],
        });

        const marker = new window.google.maps.Marker({
          position: center,
          map,
          title: "KloudKraft Consultancy",
        });

        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="padding: 8px;">
              <h1 style="font-size: 14px; font-weight: 700; color: #0f172a; margin: 0 0 4px 0;">KloudKraft Consultancy</h1>
              <p style="font-size: 12px; color: #64748b; margin: 0;">Business & Technology Training</p>
            </div>
          `,
        });

        infoWindow.open(map, marker);

        marker.addListener("click", () => {
          infoWindow.open(map, marker);
        });

        setIsMapLoading(false);
      })
      .catch((err) => {
        console.error("MAP LOAD ERROR:", err);
        setMapError(true);
        setIsMapLoading(false);
      });
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSlotChange = (slotNum, field, value) => {
    setFormData(prev => ({
      ...prev,
      [`demoSlot${slotNum}`]: {
        ...prev[`demoSlot${slotNum}`],
        [field]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.privacyPolicyConsent) {
      setMessage("Please agree to the privacy policy.");
      return;
    }
    setIsSubmitting(true);
    setMessage("");

    try {
      const scriptUrl = import.meta.env.VITE_GOOGLE_SHEETS_SCRIPT_URL;
      if (!scriptUrl || scriptUrl.includes("YOUR_SCRIPT_URL_HERE")) {
        throw new Error("Google Sheets Script URL is not configured in .env");
      }

      await fetch(
        scriptUrl,
        {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            Name: formData.name,
            CompanyName: formData.companyName,
            Email: formData.email,
            Mobile: formData.mobile,
            ConsultationType: formData.consultationType,
            DemoSlot1: `${formData.demoSlot1.date ? formData.demoSlot1.date.toLocaleDateString('en-GB') : "N/A"} (${formData.demoSlot1.time})`,
            DemoSlot2: `${formData.demoSlot2.date ? formData.demoSlot2.date.toLocaleDateString('en-GB') : "N/A"} (${formData.demoSlot2.time})`,
            DemoSlot3: `${formData.demoSlot3.date ? formData.demoSlot3.date.toLocaleDateString('en-GB') : "N/A"} (${formData.demoSlot3.time})`,
            Query: formData.query,
            WhatsAppConsent: formData.whatsappConsent ? "Yes" : "No",
          }).toString(),
        }
      );

      setMessage("Form submitted successfully! We will contact you soon.");
      setFormData({
        name: "",
        companyName: "",
        email: "",
        mobile: "",
        consultationType: "individual",
        demoSlot1: { date: null, time: "" },
        demoSlot2: { date: null, time: "" },
        demoSlot3: { date: null, time: "" },
        query: "",
        whatsappConsent: false,
        privacyPolicyConsent: false,
      });
    } catch (error) {
      console.error("FORM SUBMIT ERROR:", error);
      setMessage("Error submitting form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[9998]"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 h-[92vh] bg-white rounded-t-[2.5rem] shadow-2xl z-[9999] overflow-hidden flex flex-col font-sans"
          >
            {/* Header - More compact */}
            <div className="relative px-8 py-4 bg-white border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#126DFB] flex items-center justify-center shadow-md shadow-blue-500/20">
                  <Globe className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 font-geist leading-tight">
                    Book Consultation
                  </h2>
                </div>
              </div>
              <button
                onClick={onClose}
                className="group p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="container mx-auto px-6 py-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* LEFT: FORM SECTION (7 cols) */}
                  <div className="lg:col-span-7">
                    <div className="bg-white rounded-[32px] p-2">
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-gray-900 mb-1 font-geist tracking-tight">
                          Schedule Your Session
                        </h3>
                        <p className="text-slate-500 text-sm font-medium">
                          Fill in the details below to secure your consultation.
                        </p>
                      </div>

                      <form className="space-y-5" onSubmit={handleSubmit}>
                        {/* Basic Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">
                              Name
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-2.5 bg-gray-50/50 rounded-xl border border-gray-200 focus:border-[#126DFB] focus:bg-white transition-all outline-none text-sm font-medium"
                              placeholder="Full Name"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">
                              Company
                            </label>
                            <input
                              type="text"
                              name="companyName"
                              value={formData.companyName}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-2.5 bg-gray-50/50 rounded-xl border border-gray-200 focus:border-[#126DFB] focus:bg-white transition-all outline-none text-sm font-medium"
                              placeholder="Company Name"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">
                              Email
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-2.5 bg-gray-50/50 rounded-xl border border-gray-200 focus:border-[#126DFB] focus:bg-white transition-all outline-none text-sm font-medium"
                              placeholder="Email Address"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">
                              Mobile
                            </label>
                            <input
                              type="tel"
                              name="mobile"
                              value={formData.mobile}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-2.5 bg-gray-50/50 rounded-xl border border-gray-200 focus:border-[#126DFB] focus:bg-white transition-all outline-none text-sm font-medium"
                              placeholder="Phone Number"
                            />
                          </div>
                        </div>

                        {/* Consultation Type - Horizontal */}
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">
                            Type
                          </label>
                          <div className="flex gap-3">
                            {["individual", "company", "student"].map((type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, consultationType: type }))}
                                className={`flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all border ${formData.consultationType === type
                                    ? "bg-[#126DFB] text-white border-[#126DFB] shadow-lg shadow-blue-500/20"
                                    : "bg-gray-50/50 text-slate-500 border-gray-200 hover:border-blue-200"
                                  }`}
                              >
                                {type}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Compact Tabbed Scheduler */}
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1 flex items-center gap-1.5">
                            <Calendar className="w-3 h-3" /> Preferred Slots
                          </label>
                          <Tabs defaultValue="1" className="w-full">
                            <TabsList className="w-full bg-gray-50/50 border border-gray-100 p-1 rounded-xl h-11">
                              <TabsTrigger value="1" className="text-xs rounded-lg aria-selected:bg-[#126DFB] aria-selected:text-white aria-selected:text-sm aria-selected:font-bold aria-selected:shadow-md aria-selected:shadow-blue-500/20 transition-all">Slot 1</TabsTrigger>
                              <TabsTrigger value="2" className="text-xs rounded-lg aria-selected:bg-[#126DFB] aria-selected:text-white aria-selected:text-sm aria-selected:font-bold aria-selected:shadow-md aria-selected:shadow-blue-500/20 transition-all">Slot 2</TabsTrigger>
                              <TabsTrigger value="3" className="text-xs rounded-lg aria-selected:bg-[#126DFB] aria-selected:text-white aria-selected:text-sm aria-selected:font-bold aria-selected:shadow-md aria-selected:shadow-blue-500/20 transition-all">Slot 3</TabsTrigger>
                            </TabsList>
                            {[1, 2, 3].map((num) => (
                              <TabsContent key={num} value={num.toString()} className="pt-3">
                                <div className="space-y-3">
                                  <DatePicker
                                    value={formData[`demoSlot${num}`].date}
                                    onChange={(date) => handleSlotChange(num, "date", date)}
                                    placeholder="Pick a date"
                                  />
                                  <div className="grid grid-cols-3 gap-2">
                                    {timeSlots.map((slot) => (
                                      <button
                                        key={slot}
                                        type="button"
                                        onClick={() => handleSlotChange(num, "time", slot)}
                                        className={`py-2.5 rounded-xl text-[10px] font-bold transition-all border ${formData[`demoSlot${num}`].time === slot
                                            ? "bg-[#126DFB] text-white border-[#126DFB] shadow-sm shadow-blue-500/20"
                                            : "bg-white text-slate-500 border-gray-100 hover:border-blue-200"
                                          }`}
                                      >
                                        {slot.split(' - ')[0]}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              </TabsContent>
                            ))}
                          </Tabs>
                        </div>

                        {/* Query Textarea */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1 flex items-center gap-1.5">
                            <MessageSquare className="w-3 h-3" /> Message
                          </label>
                          <textarea
                            name="query"
                            value={formData.query}
                            onChange={handleChange}
                            rows={2}
                            className="w-full px-4 py-3 bg-gray-50/50 rounded-xl border border-gray-200 focus:border-[#126DFB] focus:bg-white transition-all outline-none text-sm font-medium resize-none"
                            placeholder="Briefly describe your requirements..."
                          />
                        </div>

                        {/* Consents & Submit */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                          <div className="space-y-2">
                            <label className="flex items-center gap-2 cursor-pointer group">
                              <input
                                type="checkbox"
                                name="whatsappConsent"
                                checked={formData.whatsappConsent}
                                onChange={handleChange}
                                className="w-3.5 h-3.5 rounded border-gray-300 text-[#25D366] focus:ring-[#25D366]"
                              />
                              <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#25D366]" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.63 1.438h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                WhatsApp Consultation
                              </span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer group">
                              <input
                                type="checkbox"
                                name="privacyPolicyConsent"
                                checked={formData.privacyPolicyConsent}
                                onChange={handleChange}
                                required
                                className="w-3.5 h-3.5 rounded border-gray-300 text-[#126DFB] focus:ring-[#126DFB]"
                              />
                              <span className="text-[11px] font-medium text-slate-500">
                                I agree to the <button
                                  type="button"
                                  onClick={onOpenPrivacy}
                                  className="text-blue-600 underline hover:text-blue-700 transition-colors"
                                >
                                  Privacy Policy
                                </button>
                              </span>
                            </label>
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmitting || !formData.privacyPolicyConsent}
                            className="group relative h-11 px-8 bg-[#126DFB] text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 overflow-hidden transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <div className="relative flex items-center justify-center gap-2 transition-transform duration-500 group-hover:-translate-y-12">
                              {isSubmitting ? "Sending..." : "Confirm Booking"}
                              <ArrowRight className="w-4 h-4" />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center gap-2 transition-transform duration-500 translate-y-12 group-hover:translate-y-0">
                              Send Request
                              <ArrowRight className="w-4 h-4" />
                            </div>
                          </button>
                        </div>

                        {message && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-3 rounded-xl text-xs font-bold text-center ${message.includes("Error") || message.includes("Please")
                              ? "bg-red-50 text-red-600 border border-red-100"
                              : "bg-green-50 text-green-600 border border-green-100"
                              }`}
                          >
                            {message}
                          </motion.div>
                        )}
                      </form>
                    </div>
                  </div>

                  {/* RIGHT: MAP & INFO SECTION (5 cols) */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <div className="bg-[#0f172a] rounded-[40px] p-8 shadow-2xl relative overflow-hidden flex flex-col h-full min-h-[500px]">
                      {/* Decoration */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full blur-3xl" />

                      <div className="flex items-center gap-3 mb-8 relative z-10">
                        <div className="p-2 bg-white/10 rounded-lg">
                          <Globe className="w-5 h-5 text-blue-400" />
                        </div>
                        <h4 className="text-xl font-bold text-white">Contact Info</h4>
                      </div>

                      <div className="space-y-8 flex-grow relative z-10">
                        <div className="flex items-start gap-4">
                          <div className="p-2 bg-white/5 rounded-lg border border-white/10 mt-1">
                            <Building2 className="w-5 h-5 text-blue-400" />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Our Office</p>
                            <p className="text-sm font-semibold text-slate-100 leading-relaxed">
                              KloudKraft Consultancy<br />
                              501, West Avenue, Phase 1<br />
                              Siddarth Nagar Society, Aundh<br />
                              Pune, Maharashtra 411067, India
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                              <Phone className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Phone</p>
                              <p className="text-sm font-semibold text-slate-100">+91 98765 43210</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                              <Mail className="w-5 h-5 text-purple-400" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Email</p>
                              <p className="text-sm font-semibold text-slate-100">contact@kloudkraft.com</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Compact Map at the bottom */}
                      <div className="mt-8 rounded-3xl overflow-hidden border border-white/10 h-64 bg-slate-800 relative shadow-inner">
                        {isMapLoading && (
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-900 z-10">
                            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          </div>
                        )}
                        <div ref={mapRef} className="w-full h-full transition-opacity" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CtaSection;
