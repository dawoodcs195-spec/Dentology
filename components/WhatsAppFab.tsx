import { CLINIC_CONFIG } from "@/config/clinic";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.8 14.01c-.25.7-1.44 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.2 1.04-2.5.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.34 2.4 1.49.3.15.47.12.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

export default function WhatsAppFab() {
  return (
    <div className="fixed right-4 bottom-5 z-40 sm:right-6 sm:bottom-6">
      <a
        href={CLINIC_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${CLINIC_CONFIG.name} on WhatsApp (${CLINIC_CONFIG.phone})`}
        className="group relative inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-whatsapp px-4 py-3 font-heading text-xs font-bold tracking-wide text-white shadow-hard-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-5 sm:py-3.5 sm:text-sm"
      >
        <span
          aria-hidden="true"
          className="absolute -inset-0.5 -z-10 animate-ping rounded-full bg-whatsapp/35 [animation-duration:2.8s] motion-reduce:hidden"
        />
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
