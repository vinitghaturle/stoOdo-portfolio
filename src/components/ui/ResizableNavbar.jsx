import React, { useState } from "react";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { LiquidGlass } from "./LiquidGlass";
import "./ResizableNavbar.css";

function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

export const Navbar = ({ children, className }) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 100);
  });

  return (
    <motion.div className={cx("rnav-root", className)}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible })
          : child,
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }) => {
  return (
    <motion.div
      animate={{
        width: visible ? "56%" : "94%",
        y: visible ? 8 : 0,
        boxShadow: visible
          ? "0 12px 40px rgba(28, 25, 23, 0.12)"
          : "0 4px 20px rgba(28, 25, 23, 0.06)",
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 42,
      }}
      className={cx("rnav-body", className)}
    >
      <LiquidGlass
        className="rnav-glass"
        contentClassName="rnav-body-inner"
        radius={999}
        bevelDepth={14}
        scale={42}
        aberration={3}
        frost={0.5}
        tint={visible ? 0.24 : 0.16}
      >
        {children}
      </LiquidGlass>
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }) => {
  const [hovered, setHovered] = useState(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cx("rnav-items", className)}
    >
      {items.map((item, idx) => (
        <a
          key={`link-${idx}`}
          href={item.link}
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="rnav-item-link"
        >
          {hovered === idx && (
            <motion.div
              layoutId="rnav-hovered"
              className="rnav-item-hover-pill"
              transition={{ type: "spring", stiffness: 350, damping: 32 }}
            />
          )}
          <span className="rnav-item-label">{item.name}</span>
        </a>
      ))}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible }) => {
  return (
    <motion.div
      animate={{
        width: visible ? "92%" : "100%",
        y: visible ? 8 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 42,
      }}
      className={cx("rnav-mobile", className)}
    >
      <LiquidGlass
        className="rnav-mobile-glass"
        contentClassName="rnav-mobile-inner"
        radius={24}
        bevelDepth={12}
        scale={36}
        aberration={2}
        frost={0.5}
        tint={visible ? 0.24 : 0.18}
      >
        {children}
      </LiquidGlass>
    </motion.div>
  );
};

export const MobileNavHeader = ({ children, className }) => {
  return <div className={cx("rnav-mobile-header", className)}>{children}</div>;
};

export const MobileNavMenu = ({ children, className, isOpen }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className={cx("rnav-mobile-menu", className)}
        >
          <LiquidGlass
            className="rnav-mobile-menu-glass"
            contentClassName="rnav-mobile-menu-inner"
            radius={20}
            bevelDepth={12}
            scale={32}
            aberration={2}
            frost={0.6}
            tint={0.35}
          >
            {children}
          </LiquidGlass>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({ isOpen, onClick }) => {
  return (
    <button
      type="button"
      className="rnav-mobile-toggle-btn"
      onClick={onClick}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
    >
      {isOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
    </button>
  );
};

export const NavbarLogo = ({ href = "#top", label = "STOODO" }) => {
  return (
    <a href={href} className="rnav-logo">
      {/* <span className="rnav-logo-badge" aria-hidden="true">
        S
      </span> */}
      <span>{label}</span>
    </a>
  );
};

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}) => {
  const variantClass = `rnav-btn--${variant}`;

  return (
    <Tag
      href={href || undefined}
      className={cx("rnav-btn", variantClass, className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
