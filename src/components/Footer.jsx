import useInstitutionInfo from "../utils/useInstituteInfo";

export default function Footer() {
  const { info } = useInstitutionInfo();
  const institute = info?.[0] || {};


  return (
    <footer className="w-full bg-[#0A1A43] text-gray-100 text-sm mt-auto">
      {/* Main Footer Content */}

      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between gap-6">
        {/* Institution Info */}
        <div className="md:w-1/2 space-y-2">
          <div className="flex items-center gap-3">
            <img
              src={institute?.logo}
              alt="College Logo"
              className="w-10 h-10 rounded-full border border-black"
            />
            <h1 className="text-2xl font-semibold">{institute?.name || "যশোর কালেক্টরেট স্কুল"}</h1>
          </div>
          <p>
            ঠিকানা: {institute?.name || "যশোর কালেক্টরেট স্কুল"},{institute?.address || "যশোর"}
          </p>
          <p>লোকেশন কোড: {institute?.address_code}</p>
          <p>
            📞 মোবাইল:{" "}
            <a href={`tel:${institute?.contact_phone}`} className="hover:underline">
              {institute?.contact_phone}
            </a>
          </p>
          <p>
            📧 ইমেইল:{" "}
            <a
              href={`mailto:${institute?.contact_email}`}
              className="hover:underline"
            >
              {institute?.contact_email}
            </a>
          </p>
        </div>
        {/* Google Map */}
        <div className="md:w-1/2 h-30 rounded-md overflow-hidden">
          <iframe
            title="Collectorate School Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.177700076525!2d89.2063631750561!3d23.163713611046916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ff105f91340303%3A0xdb2849c47948f317!2z4Kav4Ka24KeL4KawIOCmleCmvuCmsuCnh-CmleCnjeCmn-CmsOCnh-CmnyDgprjgp43gppXgp4HgprIsIOCmr-CmtuCni-CmsOClpA!5e0!3m2!1sen!2sbd!4v1753069495893!5m2!1sen!2sbd"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-400 mt-2">
        <div className="max-w-6xl mx-auto px-4 py-2 text-center text-xs text-gray-300">
          <p>
            © 2025 {institute?.name}, {institute?.address}. All rights reserved.
            <span className="mx-2">|</span>
            Powered by{" "}
            <a
              href="https://utshab.com.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:underline"
            >
              Utshab Technology Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
