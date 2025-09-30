import React from 'react';
import { twMerge } from 'tailwind-merge';

const Footer = ({ className, ...props }) => {
  // Dynamic footer data
  const footerData = {
    logo: {
      brand: "ARRA",
      name: "JEWELS"
    },
    sections: [
      {
        title: "About",
        links: [
          { label: "Who we are", href: "#", onClick: () => console.log('Who we are clicked') },
          { label: "Our mission", href: "#", onClick: () => console.log('Our mission clicked') },
          { label: "Review", href: "#", onClick: () => console.log('Review clicked') },
          { label: "Press", href: "#", onClick: () => console.log('Press clicked') }
        ]
      },
      {
        title: "Learn",
        links: [
          { label: "4C\'s of diamond", href: "#", onClick: () => console.log('4Cs clicked') },
          { label: "Crown Diamond Guide", href: "#", onClick: () => console.log('Diamond Guide clicked') },
          { label: "Grown Gemstone Guide", href: "#", onClick: () => console.log('Gemstone Guide clicked') },
          { label: "Find your ring size", href: "#", onClick: () => console.log('Ring size clicked') },
          { label: "Guide", href: "#", onClick: () => console.log('Guide clicked') }
        ]
      },
      {
        title: "Care",
        links: [
          { label: "Returns", href: "#", onClick: () => console.log('Returns clicked') },
          { label: "Shipping", href: "#", onClick: () => console.log('Shipping clicked') },
          { label: "Lifetime guarantee", href: "#", onClick: () => console.log('Guarantee clicked') },
          { label: "Ring resizing", href: "#", onClick: () => console.log('Resizing clicked') },
          { label: "FAQ\'s", href: "#", onClick: () => console.log('FAQ clicked') },
          { label: "Accessibility", href: "#", onClick: () => console.log('Accessibility clicked') }
        ]
      },
      {
        title: "Category",
        links: [
          { label: "Engagement Rings", href: "#", onClick: () => console.log('Engagement Rings clicked') },
          { label: "Wedding Rings", href: "#", onClick: () => console.log('Wedding Rings clicked') },
          { label: "Earrings", href: "#", onClick: () => console.log('Earrings clicked') },
          { label: "Bracelet", href: "#", onClick: () => console.log('Bracelet clicked') },
          { label: "Pendants", href: "#", onClick: () => console.log('Pendants clicked') }
        ]
      }
    ],
    contact: {
      title: "Connect",
      links: [
        { label: "Live chat", href: "#", onClick: () => console.log('Live chat clicked') },
        { label: "help@arrajewels.com", href: "mailto:help@arrajewels.com", onClick: () => console.log('Email clicked') },
        { label: "1-99379-029900", href: "tel:1-99379-029900", onClick: () => console.log('Phone clicked') },
        { label: "Shop place", href: "#", onClick: () => console.log('Shop place clicked') }
      ],
      socials: {
        title: "Socials",
        links: [
          { label: "Instagram", href: "#", onClick: () => console.log('Instagram clicked') },
          { label: "Facebook", href: "#", onClick: () => console.log('Facebook clicked') },
          { label: "Twitter", href: "#", onClick: () => console.log('Twitter clicked') },
          { label: "Whatsapp", href: "#", onClick: () => console.log('WhatsApp clicked') }
        ]
      }
    }
  };

  const currentYear = new Date()?.getFullYear();

  return (
    <footer 
      className={twMerge(
        'w-full bg-background-dark text-white mt-16',
        className
      )}
      {...props}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col items-center">
          {/* Dynamic Logo */}
          <div className="flex items-center gap-2 mb-12 sm:mb-16">
            <button
              onClick={() => console.log('Footer logo clicked')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span className="text-xl sm:text-2xl lg:text-5xl font-medium text-white">
                {footerData?.logo?.brand}
              </span>
              <span className="text-xl sm:text-2xl lg:text-5xl font-medium text-white">
                {footerData?.logo?.name}
              </span>
            </button>
          </div>

          {/* Divider Line */}
          <div className="w-full h-[1px] bg-background-overlay mb-12 sm:mb-16"></div>

          {/* Dynamic Footer Links Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12 sm:mb-16">
            {/* Regular sections */}
            {footerData?.sections?.map((section, index) => (
              <div key={index} className="flex flex-col gap-3">
                <h3 className="text-lg sm:text-3xl font-medium text-white mb-2">
                  {section?.title}
                </h3>
                {section?.links?.map((link, linkIndex) => (
                  <button
                    key={linkIndex}
                    onClick={link?.onClick}
                    className="text-base sm:text-lg font-medium text-text-secondary hover:text-white transition-colors text-left"
                  >
                    {link?.label}
                  </button>
                ))}
              </div>
            ))}

            {/* Connect & Socials Column */}
            <div className="flex flex-col gap-3">
              <h3 className="text-lg sm:text-3xl font-medium text-white mb-2">
                {footerData?.contact?.title}
              </h3>
              {footerData?.contact?.links?.map((link, index) => (
                <button
                  key={index}
                  onClick={link?.onClick}
                  className="text-base sm:text-lg font-medium text-text-secondary hover:text-white transition-colors text-left"
                >
                  {link?.label}
                </button>
              ))}
              
              {/* Dynamic Socials Section */}
              <div className="mt-4">
                <h4 className="text-lg sm:text-3xl font-medium text-white mb-3">
                  {footerData?.contact?.socials?.title}
                </h4>
                <div className="flex flex-col gap-3">
                  {footerData?.contact?.socials?.links?.map((social, index) => (
                    <button
                      key={index}
                      onClick={social?.onClick}
                      className="text-base sm:text-lg font-medium text-text-secondary hover:text-white transition-colors text-left"
                    >
                      {social?.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Divider Line */}
          <div className="w-full h-[1px] bg-background-overlay mb-6"></div>

          {/* Dynamic Copyright */}
          <div className="text-center">
            <p className="text-base sm:text-lg font-medium text-white">
              Copy Rights {currentYear} - {footerData?.logo?.brand} {footerData?.logo?.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;