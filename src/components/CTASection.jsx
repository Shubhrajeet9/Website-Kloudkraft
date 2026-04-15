import React, { useState, useEffect, useRef } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Mail,
  Phone,
  Briefcase,
  Send,
  User,
  Smartphone,
  Building2,
  Globe,
  ArrowRight,
} from "lucide-react";

const CtaSection = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    jobTitle: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [mapError, setMapError] = useState(false);
  const [isMapLoading, setIsMapLoading] = useState(true);

  const mapRef = useRef(null);

  const center = {
    lat: 18.563591695745068,
    lng: 73.81364537178743,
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
          zoom: 15,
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

        new window.google.maps.Marker({
          position: center,
          map,
          title: "KloudKraft Consultancy",
        });

        setIsMapLoading(false);
      })
      .catch((err) => {
        console.error("MAP LOAD ERROR:", err);
        setMapError(true);
        setIsMapLoading(false);
      });
  }, [isOpen]);

  const jobTitles = [
    { value: "", label: "Select Job Title" },
    { value: "CEO", label: "CEO" },
    { value: "CTO", label: "CTO" },
    { value: "Developer", label: "Developer" },
    { value: "Student", label: "Student" },
    { value: "Manager", label: "Manager" },
    { value: "Other", label: "Other" },
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
            Email: formData.email,
            JobTitle: formData.jobTitle,
            Mobile: formData.mobile,
          }).toString(),
        }
      );

      setMessage("Form submitted successfully!");
      setFormData({ name: "", email: "", mobile: "", jobTitle: "" });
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
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[9998]"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 h-[95vh] md:h-[92vh] bg-[#f5f5f5] rounded-t-[2rem] shadow-2xl z-[9999] overflow-hidden flex flex-col font-sans"
          >
            {/* Header */}
            <div className="relative px-8 py-6 bg-white border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#126DFB] flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 font-geist">
                    Contact Us
                  </h2>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">
                    Start your transformation today
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="group p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6 text-gray-400 group-hover:text-gray-900 transition-colors" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="container mx-auto px-4 sm:px-6 py-12 lg:px-12 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  {/* LEFT: FORM SECTION (6 cols) */}
                  <div className="lg:col-span-6">
                    <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 h-full flex flex-col justify-center relative overflow-hidden group/form">
                      <div className="absolute inset-0 dotted-grid opacity-[0.03] pointer-events-none" />
                      
                      <div className="mb-10 relative z-10">
                        <h3 className="text-4xl font-bold text-gray-900 mb-4 font-geist tracking-tight">
                          Send a Message
                        </h3>
                        <p className="text-gray-500 text-lg font-medium leading-relaxed">
                          Fill out the form below and our team will get back to
                          you within 24 hours.
                        </p>
                      </div>

                      <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
                              Full Name
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="w-full px-5 py-4 bg-gray-50/50 rounded-xl border border-gray-100 focus:border-[#126DFB] focus:ring-4 focus:ring-blue-500/5 transition-all outline-none font-medium text-gray-900 placeholder:text-gray-300 text-lg"
                              placeholder="John Doe"
                            />
                          </div>

                          <div className="space-y-3">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
                              Email Address
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-5 py-4 bg-gray-50/50 rounded-xl border border-gray-100 focus:border-[#126DFB] focus:ring-4 focus:ring-blue-500/5 transition-all outline-none font-medium text-gray-900 placeholder:text-gray-300 text-lg"
                              placeholder="john@example.com"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
                              Mobile Number
                            </label>
                            <input
                              type="tel"
                              name="mobile"
                              value={formData.mobile}
                              onChange={handleChange}
                              required
                              className="w-full px-5 py-4 bg-gray-50/50 rounded-xl border border-gray-100 focus:border-[#126DFB] focus:ring-4 focus:ring-blue-500/5 transition-all outline-none font-medium text-gray-900 placeholder:text-gray-300 text-lg"
                              placeholder="+91 98765 43210"
                            />
                          </div>

                          <div className="space-y-3">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
                              Job Title
                            </label>
                            <div className="relative">
                              <select
                                name="jobTitle"
                                value={formData.jobTitle}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-4 bg-gray-50/50 rounded-xl border border-gray-100 focus:border-[#126DFB] focus:ring-4 focus:ring-blue-500/5 transition-all outline-none font-medium text-gray-900 appearance-none cursor-pointer text-lg"
                              >
                                {jobTitles.map((job) => (
                                  <option key={job.value} value={job.value}>
                                    {job.label}
                                  </option>
                                ))}
                              </select>
                              <Briefcase className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 pointer-events-none" />
                            </div>
                          </div>
                        </div>

                        <div className="pt-6">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`group relative w-full h-16 bg-[#126DFB] text-white font-bold text-xl rounded-2xl shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 overflow-hidden transition-all duration-300 ${isSubmitting ? "opacity-70 cursor-not-allowed" : "hover:scale-[1.01] active:scale-[0.99]"}`}
                          >
                            <div className="relative h-full flex flex-col justify-center items-center">
                              <div className="flex items-center gap-2 transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-[150%]">
                                {isSubmitting ? "Sending..." : "Send Message"}
                                {!isSubmitting && <ArrowRight className="w-6 h-6 transition-transform" />}
                              </div>
                              <div className="absolute top-[150%] flex items-center gap-2 transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-[150%]">
                                {isSubmitting ? "Sending..." : "Send Message"}
                                {!isSubmitting && <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />}
                              </div>
                            </div>
                          </button>
                        </div>

                        {message && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-xl text-sm font-medium text-center ${message.includes("Error")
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

                  {/* RIGHT: MAP & INFO SECTION (6 cols) */}
                  <div className="lg:col-span-6 flex flex-col gap-6">
                    {/* Map Card */}
                    <div className="relative flex-grow rounded-3xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100 min-h-[350px]">
                      {isMapLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-50 z-10">
                          <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" />
                        </div>
                      )}

                      {mapError ? (
                        <div className="flex items-center justify-center h-full bg-slate-50 text-red-500 text-center px-4">
                          Unable to load map.
                        </div>
                      ) : (
                        <div ref={mapRef} className="w-full h-full" />
                      )}

                      {/* Floating Location Pill */}
                      <div className="absolute top-4 left-4 bg-indigo-50/50 backdrop-blur-md px-4 py-2 rounded-full border border-indigo-100 shadow-sm flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-bold text-slate-700">
                          Pune HQ
                        </span>
                      </div>
                    </div>

                    {/* Contact Info Cards */}
                    <div className="bg-slate-900 p-10 rounded-3xl text-foreground shadow-xl relative overflow-hidden">
                      {/* Abstract Background Shapes */}
                      <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
                      <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl" />

                      <h4 className="text-xl font-bold mb-8 relative z-10">
                        Contact Information
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                        <div className="flex items-start gap-5 md:col-span-2">
                          <div className="p-3 bg-indigo-50/50 rounded-xl">
                            <Building2 className="w-6 h-6 text-blue-400" />
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-1">
                              Office
                            </div>
                            <div className="text-base font-medium text-slate-200 leading-relaxed">
                              KloudKraft Consultancy
                              <br />
                              West Avenue, Pune, Maharashtra
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-5">
                          <div className="p-3 bg-indigo-50/50 rounded-xl">
                            <Phone className="w-6 h-6 text-emerald-400" />
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-1">
                              Phone
                            </div>
                            <div className="text-base font-medium text-slate-200">
                              +91 98765 43210
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-5">
                          <div className="p-3 bg-indigo-50/50 rounded-xl">
                            <Mail className="w-6 h-6 text-purple-400" />
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-1">
                              Email
                            </div>
                            <div className="text-base font-medium text-slate-200">
                              contact@kloudkraft.com
                            </div>
                          </div>
                        </div>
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
