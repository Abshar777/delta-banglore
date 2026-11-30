"use client";

import React, { useState, useEffect } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaSnapchat, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaX, FaXTwitter } from "react-icons/fa6";

const footerData = [
  {
    heading: "Links",
    items: [
      { label: "Support", href: "https://wa.me/919187236407" },
      { label: "Terms of Use", href: "https://www.deltainstitutions.com/termsandcondition" },
      { label: "Privacy Policy", href: "https://www.deltainstitutions.com/privacy-policy" },
    ],
  },
  {
    heading: "Sitemap",
    items: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Contact",
    items: [
      {
        label: (
          <>
            {/* +91 7736859513 */}
            {/* <br />  */}
           #412A, 4th Floor, Prestige Towers, Residency Road, Bengaluru, Karnataka – 560025, India
          </>
        ),
        href: "",
        target: "_blank",
        rel: "nofollow noopener",
      },
      {
        label: "GST NO: 29AAJCE5364R1ZP",
        href: "",
      },
      {
        label: "info@deltainstitutions.com",
        href: "mailto:info@deltainstitutions.com",
      },
      {
        label: "+919187236407",
        href: "tel:+919187236407",
      },
    ],
    social: [
      {
        icon: <FaLinkedin />,
        href: 'https://www.linkedin.com/company/delta-international-academy/mycompany/?viewAsMember=true',
      },
      {
        icon: <FaFacebook />,
        href: 'https://www.facebook.com/profile.php?id=100092268086708',
      },
      {
        icon: <FaInstagram />,
        href: 'https://instagram.com/delta_international_institute?igshid=YmMyMTA2M2Y=',
      },
      {
        icon: <FaXTwitter />,
        href: 'https://x.com/DeltaI17228',
      },
      // {
      //   icon: <FaSnapchat/>,
      //   href: ' https://www.snapchat.com/add/deltamens1?share_id=lbwxHFqwycE&locale=en-GB',
      // },
      {
        icon: <FaYoutube />,
        href: 'https://www.youtube.com/channel/UCrxRRxzEy84uX-MZqxFSy2g',
      },
      // {
      //   icon: <FaTiktok/>,
      //   href: 'https://www.tiktok.com/@deltainstitute?_r=1&_t=ZS-910aLwB4FHT',
      // },

    ]
  },
];

const Footer = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return (
    <footer id="tt-footer" className="border-top">
      <div className="tt-footer-inner tt-wrap">
        <div className="tt-row">
          {footerData.map((section, index) => (
            <div key={index} className="tt-col-xl-3 tt-col-sm-6">
              <div className="tt-footer-widget">
                <h5 className="tt-footer-widget-heading">{section.heading}</h5>
                <ul className="tt-footer-widget-list">
                  {section.items.map((item, idx) => (
                    <li key={idx}>
                      <a
                        href={item.href}
                        className="tt-link"
                        target={"_self"}
                        rel={""}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  {section.social && (
                    <li>
                      <div className="tt-social-buttons">
                        <ul>
                          {section.social.map((socialItem, i) => (
                            <li key={i}>
                              <a
                                href={socialItem.href}
                                className="tt-magnetic-item"
                              >
                                {socialItem.icon}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          ))}

          {/* Logo & Copyright */}
          <div className="tt-col-xl-3 tt-col-sm-6 tt-justify-content-xl-end">
            <div className="tt-footer-widget">
              <ul className="tt-footer-widget-list">
                <li>
                  <div className="tt-footer-logo">
                    <a href="/">
                      <img
                        src="/logos-pdf.png"
                        // style={{ scale: 2.5 ,filter:"grayscale(100%) brightness(10)"}}
                        className="tt-logo-light"
                        loading="lazy"
                        alt="Logo"
                      />
                      <img
                        src="/logos-pdf.png"
                        className="tt-logo-dark"
                        loading="lazy"
                        // style={{ filter:"brightness(.1)"}}
                        alt="Logo"
                      />
                    </a>
                  </div>
                </li>
                <li>
                  <div className="tt-footer-copyright md:ml-5">
                    Delta International Institute &copy; 2026 All Rights Reserved
                  </div>
                </li>
              </ul>
              <p
                className="tt-footer-disclaimer"
                style={{ fontSize: "12px", opacity: 0.6, marginTop: "20px", lineHeight: 1.6 }}
              >
                Risk disclaimer: Delta International Institute provides trading
                education only. We do not provide investment advice, tips,
                signals or trading services, and we are not a SEBI-registered
                investment adviser or research analyst. Trading in forex,
                crypto, stocks and derivatives carries a high risk of loss and
                is not suitable for everyone. Indian residents must trade only
                through permitted products and SEBI-registered brokers on
                recognised exchanges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
