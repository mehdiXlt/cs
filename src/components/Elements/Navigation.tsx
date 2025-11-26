import { useState, useEffect } from "react";
import { HiMenuAlt4 } from "react-icons/hi";
import { IoMdArrowForward, IoMdClose, IoIosArrowDown } from "react-icons/io";
import { HiOutlineTranslate } from "react-icons/hi";
import kids from "../../assets/Kidsacademy.svg";
import Logo from "../../assets/LOGO.svg";
import "./Navigation.css";

// Data for the 6 new sub-links
const categoriesSubLinks = [
  { label: "Computer Science", count: 8, color: "#294CFF" },
  { label: "Design", count: 4, color: "#03BF51" },
  { label: "Marketing", count: 4, color: "#FFBD00" },
  { label: "Digital management", count: 4, color: "#FF6A00" },
  { label: "Cyber security", count: 4, color: "#FF5454" },
  { label: "Data & AI", count: 4, color: "#8F2DFF" },
];

interface NavLink {
  label: string;
  imageSrc?: string;
  isNew: boolean;
  subLinks?: typeof categoriesSubLinks;
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const navLinks: NavLink[] = [
    { label: "Catégories", isNew: false, subLinks: categoriesSubLinks },
    { label: "Ecosystem code & sens", isNew: false },
    { label: "Formation B2B", isNew: false },
    { label: "Cértification", isNew: true },
    { label: "Kids Academy", isNew: false, imageSrc: kids },
  ];

  const openDrawer = () => {
    setIsOpen(true);
  };

  const closeDrawer = () => {
    setIsOpen(false);
    setTimeout(() => setActiveIndex(null), 300);
  };

  const handleLinkClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <div className="navigation">
        <div className="navigation__wrapper">
          <div className="nav__left">
            <div className="navigation__tog" onClick={openDrawer}>
              <HiMenuAlt4 size={20} />
            </div>
            <p>
              Appelez-nous <br />
              <a href="tel:+213554959357">+213 554 95 93 57</a>
            </p>
          </div>

          <div className="nav__center">
            <img src={Logo} alt="Logo" />
          </div>

          <div className="nav__right">
            <div className="navigation__tog">
              <HiOutlineTranslate size={20} />
            </div>
            <div className="navigation__register">
              S’inscrire
              <IoMdArrowForward size={20} />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`drawer__overlay ${isOpen ? "active" : ""}`}
        onClick={closeDrawer}
      ></div>

      <div className={`drawer ${isOpen ? "active" : ""}`}>
        <div className="drawer__header">
          <div className="drawer__close" onClick={closeDrawer}>
            <IoMdClose size={20} />
          </div>
          <div className="drawer__logo">
            <img src={Logo} alt="Logo" />
          </div>
          <div className="drawer__spacer"></div>
        </div>

        <div className="drawer__content">
          <div className="drawer__list">
            {navLinks.map((item, index) => (
              <div key={index}>
                <div
                  className={`drawer__link ${
                    activeIndex === index ? "active" : ""
                  }`}
                  onClick={() => handleLinkClick(index)}
                >
                  <div className="drawer__link-left">
                    {item.imageSrc ? (
                      <img
                        src={item.imageSrc}
                        alt={item.label}
                        style={{ height: "16px", width: "auto" }}
                      />
                    ) : (
                      item.label
                    )}
                    {item.isNew && (
                      <span className="drawer__badge">Nouveau</span>
                    )}
                  </div>
                  <div className="drawer__arrow">
                    <IoIosArrowDown size={20} />
                  </div>
                </div>

                {activeIndex === index && item.subLinks && (
                  <div className="drawer__sub-links-wrapper">
                    {item.subLinks.map((subItem, subIndex) => (
                      <div key={subIndex} className="drawer__sub-link">
                        <span style={{ color: subItem.color }}>
                          {subItem.label}
                        </span>
                        <span className="drawer__sub-badge">
                          {subItem.count} formations
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
