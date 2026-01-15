import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

export const WhatsAppButton = () => {
  const [isHovered, setIsHovered] = useState(false);
  const phoneNumber = '27639646721'; // Format: country code + number without + or spaces
  const message = "Hi! I'm contacting you from your website. I'd like to know more about your petroleum products and services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Contact us on WhatsApp"
    >
      {/* Button */}
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
        
        {/* Main button */}
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300">
          <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="currentColor" />
        </div>
        
        {/* Pulse animation */}
        <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20" />
      </div>

      {/* Tooltip */}
      {isHovered && (
        <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-card border border-border rounded-lg px-4 py-2 shadow-lg whitespace-nowrap animate-fade-in">
          <p className="text-sm font-semibold text-foreground">Chat with us on WhatsApp</p>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
            <div className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-border" />
          </div>
        </div>
      )}
    </a>
  );
};