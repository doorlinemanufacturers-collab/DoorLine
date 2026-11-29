import { waLink } from '@/lib/site';

// Slim top bar like the big hardware stores: call and WhatsApp on every page.
export default function TopBar({ site }) {
  const tel = String(site.phone || '').replace(/[^\d+]/g, '');
  return (
    <div className="topbar">
      <div className="container topbarin">
        <span>Manufacturer in Lahore, Pakistan · {site.hours}</span>
        <span>
          <a href={`tel:${tel}`}>Call Now {site.phone}</a>
          <a href={waLink(site.whatsapp, 'Assalam o Alaikum, I need wholesale rates.')} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 14 }}>WhatsApp {site.whatsappDisplay || site.whatsapp}</a>
        </span>
      </div>
    </div>
  );
}
