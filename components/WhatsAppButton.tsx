import React from 'react';
import { ArrowRight } from 'lucide-react';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  className?: string;
  withArrow?: boolean;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message = "Hello Nova Decorative! 🏢 I'm interested in your premium interior panels and would like to explore your latest collection. ✨ Kindly share more information. 📁",
  label = "Enquire Now",
  className = "",
  withArrow = false,
}) => {
  const whatsappUrl = `https://wa.me/916352711793?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center justify-center gap-3 w-fit bg-[#25D366] hover:bg-[#128C7E] text-white px-10 py-3.5 rounded-full font-bold text-[11px] uppercase tracking-[0.1em] transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#25D366]/20 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] w-full h-full z-10 pointer-events-none" />
      <svg viewBox="0 0 24 24" className="h-[20px] w-[20px] fill-current relative z-20 flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652a11.99 11.99 0 005.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896a11.817 11.817 0 00-3.48-8.45zM12.045 21.785h-.005a9.96 9.96 0 01-5.031-1.366l-.361-.214-3.741.975.999-3.648-.235-.374a9.831 9.831 0 01-1.516-5.26C2.158 6.41 6.579 2 12.05 2c2.636 0 5.112 1.022 6.977 2.877a9.817 9.817 0 012.89 6.985c-.004 5.462-4.426 9.923-9.872 9.923zm5.415-7.428c-.297-.149-1.758-.867-2.031-.967-.272-.099-.47-.148-.669.149-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.019-.457.13-.606.134-.133.297-.347.446-.52.149-.174.199-.298.298-.497.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01a1.09 1.09 0 00-.793.372c-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.078 4.487.709.307 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      </svg>
      <span className="relative z-20">{label}</span>
      {withArrow && <ArrowRight size={16} className="relative z-20 group-hover:translate-x-1 transition-transform" />}
    </a>
  );
};

export default WhatsAppButton;
