"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const autoCompleteRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "", phone: "", email: "",
    addressLine1: "", addressLine2: "",
    city: "", state: "", zip: "",
    typeOfCleaning: "Residential",
    squareFootage: "", preferredDate: "", notes: "",
  });

  useEffect(() => {
    if (!isOpen) return;

    const initAutocomplete = () => {
      if (!window.google || !autoCompleteRef.current) return;

      const autocomplete = new (window as any).google.maps.places.Autocomplete(
        autoCompleteRef.current,
        {
          componentRestrictions: { country: "us" },
          fields: ["address_components", "formatted_address"],
        }
      );

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        if (!place.address_components) return;

        const getC = (t: string) =>
          place.address_components?.find((c: any) => c.types.includes(t))?.long_name || "";

        setFormData((prev) => ({
          ...prev,
          addressLine1: `${getC("street_number")} ${getC("route")}`.trim(),
          city: getC("locality"),
          state: getC("administrative_area_level_1"),
          zip: getC("postal_code"),
        }));
      });
    };

    if (window.google) {
      initAutocomplete();
    } else {
      const interval = setInterval(() => {
        if (window.google) {
          clearInterval(interval);
          initAutocomplete();
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  // Маска телефона (США)
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^\d]/g, "");
    let formatted = value;
    if (value.length > 3 && value.length <= 6) formatted = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    else if (value.length > 6) formatted = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
    setFormData({ ...formData, phone: formatted });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyS834w-9JGJepF9VWkx-bMk6lqYtaHIhbFukZ2_5fkygN4GadcylrihBhXcq7iHK3S/exec";
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(formData),
      });
      setIsSubmitted(true);
      setTimeout(() => { setIsSubmitted(false); onClose(); }, 3000);
    } catch (err) {
      alert("Error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-[600px] rounded-2xl bg-white p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-black transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {isSubmitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-500">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-black">Request Sent!</h3>
                <p className="mt-2 text-lg text-gray-600">We'll contact you shortly to confirm details.</p>
              </div>
            ) : (
              <>
                <h3 className="mb-6 text-2xl font-bold text-black text-center">Get a Free Quote</h3>

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      required
                      type="text"
                      placeholder="Full Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                  />

                  <div>
                    <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Service Type</label>
                    <select
                      value={formData.typeOfCleaning}
                      onChange={(e) => setFormData({ ...formData, typeOfCleaning: e.target.value })}
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none cursor-pointer appearance-none focus:border-primary transition-colors"
                    >
                      <option value="Residential">Residential Cleaning</option>
                      <option value="Commercial">Commercial Cleaning</option>
                      <option value="Window Cleaning">Window Cleaning</option>
                      <option value="Pressure Washing">Pressure Wash</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Address Line 1</label>
                    <input
                      ref={autoCompleteRef}
                      placeholder="Start typing your address..."
                      className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none transition-colors"
                    />
                  </div>

                  <input
                    placeholder="Apt, Suite, Unit (Line 2)"
                    value={formData.addressLine2}
                    onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                    className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                  />

                  <div className="grid grid-cols-3 gap-2">
                    <input
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                    <input
                      placeholder="State"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                    <input
                      placeholder="ZIP"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Service Date</label>
                      <input
                        required
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Square Footage</label>
                      <input
                        type="number"
                        placeholder="2500"
                        value={formData.squareFootage}
                        onChange={(e) => setFormData({ ...formData, squareFootage: e.target.value })}
                        className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Any special instructions or notes?"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none resize-none focus:border-primary transition-colors"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 w-full rounded-full bg-primary py-4 font-bold text-white transition-all hover:bg-opacity-90 active:scale-95 disabled:bg-opacity-50 shadow-lg"
                  >
                    {loading ? "Sending Request..." : "Submit Request"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;


// "use client";
// import React, { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
//   const [loading, setLoading] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const autoCompleteRef = useRef<HTMLInputElement>(null);

//   const [formData, setFormData] = useState({
//     name: "", phone: "", email: "",
//     addressLine1: "", addressLine2: "",
//     city: "", state: "", zip: "",
//     typeOfCleaning: "Residential",
//     squareFootage: "", preferredDate: "", notes: "",
//   });

//   // Инициализация нового Autocomplete
//  useEffect(() => {
//   if (!isOpen) return;

//   const initAutocomplete = () => {
//     if (!window.google || !autoCompleteRef.current) return;

//     const autocomplete = new window.google.maps.places.Autocomplete(
//       autoCompleteRef.current,
//       {
//         componentRestrictions: { country: "us" },
//         fields: ["address_components", "formatted_address"],
//       }
//     );

//     autocomplete.addListener("place_changed", () => {
//       const place = autocomplete.getPlace();
//       if (!place.address_components) return;

//       const getC = (t: string) =>
//         place.address_components?.find((c: any) => c.types.includes(t))
//           ?.long_name || "";

//       setFormData((prev) => ({
//         ...prev,
//         addressLine1: `${getC("street_number")} ${getC("route")}`.trim(),
//         city: getC("locality"),
//         state: getC("administrative_area_level_1"),
//         zip: getC("postal_code"),
//       }));
//     });
//   };

//   // Ждём пока google загрузится
//   if (window.google) {
//     initAutocomplete();
//   } else {
//     const interval = setInterval(() => {
//       if (window.google) {
//         clearInterval(interval);
//         initAutocomplete();
//       }
//     }, 100);
//     return () => clearInterval(interval);
//   }
// }, [isOpen]);

//   // Маска телефона (США)
//   const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.replace(/[^\d]/g, "");
//     let formatted = value;
//     if (value.length > 3 && value.length <= 6) formatted = `(${value.slice(0, 3)}) ${value.slice(3)}`;
//     else if (value.length > 6) formatted = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
//     setFormData({ ...formData, phone: formatted });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyS834w-9JGJepF9VWkx-bMk6lqYtaHIhbFukZ2_5fkygN4GadcylrihBhXcq7iHK3S/exec";
//       await fetch(SCRIPT_URL, {
//         method: "POST",
//         mode: "no-cors",
//         headers: { "Content-Type": "text/plain" },
//         body: JSON.stringify(formData),
//       });
//       setIsSubmitted(true);
//       setTimeout(() => { setIsSubmitted(false); onClose(); }, 3000);
//     } catch (err) {
//       alert("Error!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
//           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
//           <motion.div className="relative w-full max-w-[600px] rounded-2xl bg-white p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
//             {isSubmitted ? (
//               <div className="py-12 text-center text-black">
//                 <h3 className="text-3xl font-bold">Success!</h3>
//                 <p>We received your request.</p>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <h3 className="text-2xl font-bold text-black text-center">Get a Free Quote</h3>
                
//                 <div className="grid grid-cols-2 gap-4">
//                   <input required placeholder="Name *" value={formData.name} onChange={(e)=>setFormData({...formData, name:e.target.value})} className="border p-3 rounded-lg text-black w-full" />
//                   <input required placeholder="Phone *" value={formData.phone} onChange={handlePhoneChange} className="border p-3 rounded-lg text-black w-full" />
//                 </div>

//                 <input required type="email" placeholder="Email *" value={formData.email} onChange={(e)=>setFormData({...formData, email:e.target.value})} className="border p-3 rounded-lg text-black w-full" />

//                 {/* Поле с новым Autocomplete через ref */}
//                 <div>
//                   <label className="text-xs font-bold text-gray-400">ADDRESS (AUTOCOMPLETE)</label>
//                   <input
//                     ref={autoCompleteRef}
//                     placeholder="Start typing your address..."
//                     className="border p-3 rounded-lg text-black w-full focus:ring-2 focus:ring-primary outline-none"
//                     defaultValue=""
//                   />
//                 </div>

//                 <div className="grid grid-cols-3 gap-2">
//                   <input placeholder="City" value={formData.city} onChange={(e)=>setFormData({...formData, city:e.target.value})} className="border p-3 rounded-lg text-black" />
//                   <input placeholder="State" value={formData.state} onChange={(e)=>setFormData({...formData, state:e.target.value})} className="border p-3 rounded-lg text-black" />
//                   <input placeholder="ZIP" value={formData.zip} onChange={(e)=>setFormData({...formData, zip:e.target.value})} className="border p-3 rounded-lg text-black" />
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <input required type="date" value={formData.preferredDate} onChange={(e)=>setFormData({...formData, preferredDate:e.target.value})} className="border p-3 rounded-lg text-black w-full" />
//                   <input type="number" placeholder="Sq Footage" value={formData.squareFootage} onChange={(e)=>setFormData({...formData, squareFootage:e.target.value})} className="border p-3 rounded-lg text-black w-full" />
//                 </div>

//                 <button type="submit" disabled={loading} className="w-full bg-primary text-white py-4 rounded-full font-bold hover:bg-opacity-90 transition-all">
//                   {loading ? "Sending..." : "Submit Request"}
//                 </button>
//               </form>
//             )}
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default ContactModal;




// "use client";
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Autocomplete from "react-google-autocomplete";

// const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
//   const [loading, setLoading] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   // Состояние формы (все ключи теперь совпадают с Google Script)
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     addressLine1: "",
//     addressLine2: "",
//     city: "",
//     state: "",
//     zip: "",
//     typeOfCleaning: "Residential", // По умолчанию
//     squareFootage: "",             // Исправлена опечатка
//     preferredDate: "",
//     notes: "",
//   });

//   // 1. Маска для американского телефона: (123) 456-7890
//   const formatPhoneNumber = (value: string) => {
//     if (!value) return value;
//     const phoneNumber = value.replace(/[^\d]/g, ""); // Оставляем только цифры
//     const phoneNumberLength = phoneNumber.length;
    
//     if (phoneNumberLength < 4) return phoneNumber;
//     if (phoneNumberLength < 7) {
//       return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
//     }
//     return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
//   };

//   const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const formattedPhoneNumber = formatPhoneNumber(e.target.value);
//     setFormData({ ...formData, phone: formattedPhoneNumber });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     // Защита: проверяем, что телефон введен полностью (10 цифр)
//     const rawPhone = formData.phone.replace(/[^\d]/g, "");
//     if (rawPhone.length > 0 && rawPhone.length < 10) {
//       alert("Please enter a valid 10-digit phone number.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyS834w-9JGJepF9VWkx-bMk6lqYtaHIhbFukZ2_5fkygN4GadcylrihBhXcq7iHK3S/exec";

//       await fetch(SCRIPT_URL, {
//         method: "POST",
//         mode: "no-cors",
//         headers: { "Content-Type": "text/plain" },
//         body: JSON.stringify(formData),
//       });

//       // Показываем галочку успеха
//       setIsSubmitted(true);
      
//       // Очищаем форму
//       setFormData({
//         name: "", phone: "", email: "", addressLine1: "", addressLine2: "",
//         city: "", state: "", zip: "", typeOfCleaning: "Residential",
//         squareFootage: "", preferredDate: "", notes: ""
//       });

//       // Закрываем окно через 3 секунды
//       setTimeout(() => { setIsSubmitted(false); onClose(); }, 3000);
//     } catch (error) {
//       alert("Error sending request. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
//           {/* Фон с простым блюром */}
//           <motion.div 
//             initial={{ opacity: 0 }} 
//             animate={{ opacity: 1 }} 
//             exit={{ opacity: 0 }}
//             className="absolute inset-0 bg-black/60 backdrop-blur-md" 
//             onClick={onClose} 
//           />
          
//           <motion.div 
//             initial={{ scale: 0.9, opacity: 0, y: 20 }} 
//             animate={{ scale: 1, opacity: 1, y: 0 }} 
//             exit={{ scale: 0.9, opacity: 0, y: 20 }}
//             className="relative w-full max-w-[600px] rounded-2xl bg-white p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
//           >
//             {/* Кнопка закрытия */}
//             <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-black transition-colors">
//               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
//             </button>

//             {isSubmitted ? (
//               <div className="py-12 text-center">
//                 <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-500">
//                   <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
//                 </div>
//                 <h3 className="text-3xl font-bold text-black">Request Sent!</h3>
//                 <p className="mt-2 text-lg text-gray-600">We'll contact you shortly to confirm details.</p>
//               </div>
//             ) : (
//               <>
//                 <h3 className="mb-6 text-2xl font-bold text-black text-center">Get a Free Quote</h3>
                
//                 <form onSubmit={handleSubmit} className="space-y-4 text-left">
//                   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                     <input required type="text" placeholder="Full Name *" value={formData.name} onChange={(e)=>setFormData({...formData, name:e.target.value})} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors" />
                    
//                     {/* Поле телефона с маской */}
//                     <input required type="tel" placeholder="Phone Number *" value={formData.phone} onChange={handlePhoneChange} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors" />
//                   </div>

//                   <input required type="email" placeholder="Email Address *" value={formData.email} onChange={(e)=>setFormData({...formData, email:e.target.value})} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors" />

//                   {/* ВЕРНУЛИ ВЫБОР УСЛУГИ */}
//                   <div>
//                     <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Service Type</label>
//                     <select
//                       value={formData.typeOfCleaning}
//                       onChange={(e)=>setFormData({...formData, typeOfCleaning:e.target.value})}
//                       className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none cursor-pointer appearance-none focus:border-primary transition-colors"
//                     >
//                       <option value="Residential">Residential Cleaning</option>
//                       <option value="Commercial">Commercial Cleaning</option>
//                       <option value="Window Cleaning">Window Cleaning</option>
//                       <option value="Pressure Washing">Pressure Wash</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Address Line 1</label>
//                     <Autocomplete
//                       apiKey="AIzaSyBYOTBz6LnVLVpkmY5cDlmpgQhqqNT7uZY"
//                       onPlaceSelected={(place) => {
//                         const comps = place.address_components;
//                         if (!comps) return;
//                         const getC = (t: string) => comps.find((c: any) => c.types.includes(t))?.long_name || "";
//                         setFormData({
//                           ...formData,
//                           addressLine1: `${getC("street_number")} ${getC("route")}`.trim(),
//                           city: getC("locality"),
//                           state: getC("administrative_area_level_1"),
//                           zip: getC("postal_code")
//                         });
//                       }}
//                       options={{ types: ["address"], componentRestrictions: { country: "us" } }}
//                       className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none transition-colors"
//                       placeholder="Start typing your address..."
//                     />
//                   </div>

//                   <input placeholder="Apt, Suite, Unit (Line 2)" value={formData.addressLine2} onChange={(e)=>setFormData({...formData, addressLine2:e.target.value})} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors" />

//                   <div className="grid grid-cols-3 gap-2">
//                     <input placeholder="City" value={formData.city} onChange={(e)=>setFormData({...formData, city:e.target.value})} className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors" />
//                     <input placeholder="State" value={formData.state} onChange={(e)=>setFormData({...formData, state:e.target.value})} className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors" />
//                     <input placeholder="ZIP" value={formData.zip} onChange={(e)=>setFormData({...formData, zip:e.target.value})} className="rounded-lg border border-stroke bg-gray-50 px-3 py-3 text-black outline-none focus:border-primary transition-colors" />
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div>
//                       <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Service Date</label>
//                       <input required type="date" value={formData.preferredDate} onChange={(e)=>setFormData({...formData, preferredDate:e.target.value})} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors" />
//                     </div>
//                     <div>
//                       {/* ИСПРАВЛЕНА ОПЕЧАТКА: value={formData.squareFootage} */}
//                       <label className="mb-1 block text-xs font-bold text-gray-500 uppercase">Square Footage</label>
//                       <input type="number" placeholder="2500" value={formData.squareFootage} onChange={(e)=>setFormData({...formData, squareFootage:e.target.value})} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none focus:border-primary transition-colors" />
//                     </div>
//                   </div>

//                   <textarea rows={2} placeholder="Any special instructions or notes?" value={formData.notes} onChange={(e)=>setFormData({...formData, notes:e.target.value})} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black outline-none resize-none focus:border-primary transition-colors" />

//                   <button type="submit" disabled={loading} className="mt-2 w-full rounded-full bg-primary py-4 font-bold text-white transition-all hover:bg-opacity-90 active:scale-95 disabled:bg-opacity-50 shadow-lg">
//                     {loading ? "Sending Request..." : "Submit Request"}
//                   </button>
//                 </form>
//               </>
//             )}
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default ContactModal;



//////////////////////////////////////////////////////////////////
// "use client";
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Autocomplete from "react-google-autocomplete";

// const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
//   const [loading, setLoading] = useState(false);
//   const [isSubmitted, setIsSubmitted] = useState(false);
  
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     address: "",
//     typeOfCleaning: "Residential",
//     squareFootage: "",
//     preferredDate: "",
//     notes: "",
//     photoUrl: ""
//   });

//   // Функция для наложения маски (123) 456-7890
//   const formatPhoneNumber = (value: string) => {
//     if (!value) return value;
//     const phoneNumber = value.replace(/[^\d]/g, "");
//     const phoneNumberLength = phoneNumber.length;
//     if (phoneNumberLength < 4) return phoneNumber;
//     if (phoneNumberLength < 7) {
//       return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
//     }
//     return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
//   };

//   const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const formattedPhoneNumber = formatPhoneNumber(e.target.value);
//     setFormData({ ...formData, phone: formattedPhoneNumber });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     // Проверка на заполненность маски (минимум 10 цифр)
//     const rawPhone = formData.phone.replace(/[^\d]/g, "");
//     if (rawPhone.length < 10) {
//       alert("Please enter a full 10-digit phone number.");
//       return;
//     }

//     setLoading(true);

//     try {
//       const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbznM2r3rPqWOgyjo9WwXz735NykwsKeNsD1i2XWuGRCCXOSlx70d42pty0BXCKuVL5n8g/exec";

//       await fetch(SCRIPT_URL, {
//         method: "POST",
//         mode: "no-cors",
//         headers: { "Content-Type": "text/plain" },
//         body: JSON.stringify(formData),
//       });

//       setIsSubmitted(true);
//       setFormData({ 
//         name: "", phone: "", email: "", address: "", 
//         typeOfCleaning: "Residential", squareFootage: "", 
//         preferredDate: "", notes: "", photoUrl: "" 
//       });

//       setTimeout(() => {
//         setIsSubmitted(false);
//         onClose();
//       }, 3000);
//     } catch (error) {
//       console.error("Error submitting form:", error);
//       alert("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
//           <motion.div 
//             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="absolute inset-0 bg-black/60 backdrop-blur-md"
//           />
//           <motion.div 
//             initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
//             className="relative w-full max-w-[550px] rounded-2xl bg-white p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
//           >
//             <button onClick={onClose} className="absolute right-4 top-4 text-body-color hover:text-primary transition-colors">
//               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
//             </button>

//             {isSubmitted ? (
//               <div className="py-12 text-center">
//                 <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-500">
//                   <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
//                 </div>
//                 <h3 className="text-3xl font-bold text-black">Request Sent!</h3>
//                 <p className="mt-2 text-lg text-body-color">We'll contact you shortly to confirm the details.</p>
//               </div>
//             ) : (
//               <>
//                 <h3 className="mb-2 text-2xl font-bold text-black text-center">Get a Free Estimate</h3>
//                 <p className="mb-8 text-body-color text-center">North Shore's trusted exterior cleaning experts.</p>
                
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-black">Name *</label>
//                       <input 
//                         required 
//                         minLength={2}
//                         type="text" 
//                         value={formData.name} 
//                         onChange={(e) => setFormData({...formData, name: e.target.value})} 
//                         className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none transition-all focus:ring-1 focus:ring-primary" 
//                         placeholder="John Doe" 
//                       />
//                     </div>
//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-black">Phone *</label>
//                       <input 
//                         required 
//                         type="tel"
//                         value={formData.phone} 
//                         onChange={handlePhoneChange} 
//                         className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none transition-all focus:ring-1 focus:ring-primary" 
//                         placeholder="(123) 456-7890" 
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-sm font-semibold text-black">Service Address *</label>
//                     <input 
//                       required 
//                       type="text" 
//                       value={formData.address} 
//                       onChange={(e) => setFormData({...formData, address: e.target.value})} 
//                       className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none transition-all focus:ring-1 focus:ring-primary" 
//                       placeholder="Street, City, Zip Code" 
//                     />
//                   </div>

//                   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-black">Cleaning Type</label>
//                       <select value={formData.typeOfCleaning} onChange={(e) => setFormData({...formData, typeOfCleaning: e.target.value})} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none appearance-none cursor-pointer">
//                         <option value="Residential">Residential</option>
//                         <option value="Commercial">Commercial</option>
//                         <option value="Window Cleaning">Window Cleaning</option>
//                         <option value="Pressure Wash">Pressure Wash</option>
//                       </select>
//                     </div>
//                     <div>
//                       <label className="mb-2 block text-sm font-semibold text-black">Sq. Footage (approx)</label>
//                       <input type="number" value={formData.squareFootage} onChange={(e) => setFormData({...formData, squareFootage: e.target.value})} className="w-full rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none" placeholder="2500" />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="mb-2 block text-sm font-semibold text-black">Additional Notes</label>
//                     <textarea rows={3} value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} className="w-full resize-none rounded-lg border border-stroke bg-gray-50 px-4 py-3 text-black focus:border-primary outline-none" placeholder="Special instructions..." />
//                   </div>

//                   <button 
//                     type="submit" 
//                     disabled={loading} 
//                     className="w-full rounded-full bg-primary py-4 font-bold text-white shadow-signUp transition hover:bg-opacity-90 active:scale-95 disabled:bg-opacity-50 flex justify-center items-center"
//                   >
//                     {loading ? (
//                       <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
//                     ) : "Submit Request"}
//                   </button>
//                 </form>
//               </>
//             )}
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default ContactModal;

