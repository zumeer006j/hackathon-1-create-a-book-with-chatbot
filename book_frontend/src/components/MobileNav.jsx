import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useThemeConfig } from '@docusaurus/theme-common';
import clsx from 'clsx';
import styles from './MobileNav.module.css';

function MobileNavItem({ item, level = 0 }) {
  const { pathname } = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);

  const { type, label, href, to, items } = item;

  if (type === 'category') {
    const isActive = items?.some(child =>
      (child.href && pathname.startsWith(child.href)) ||
      (child.to && pathname.startsWith(child.to))
    );

    return (
      <li className={clsx(styles.navItem, styles.navCategory, {
        [styles.navCategoryLevel0]: level === 0,
        [styles.navCategoryLevel1]: level === 1,
        [styles.navCategoryActive]: isActive,
      })}>
        <button
          className={styles.navCategoryButton}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          <span className={styles.navCategoryLabel}>{label}</span>
          <span className={clsx(styles.navCategoryChevron, {
            [styles.navCategoryChevronRotated]: isExpanded
          })}>
            {isExpanded ? '▲' : '▼'}
          </span>
        </button>
        {isExpanded && (
          <ul className={styles.navCategoryItems}>
            {items?.map((child, idx) => (
              <MobileNavItem
                key={idx}
                item={child}
                level={level + 1}
              />
            ))}
          </ul>
        )}
      </li>
    );
  }

  if (type === 'link') {
    const isActive = pathname === href || pathname === to;

    return (
      <li className={clsx(styles.navItem, {
        [styles.navItemActive]: isActive
      })}>
        <Link
          to={to || href}
          className={clsx(styles.navLink, {
            [styles.navLinkActive]: isActive
          })}
        >
          {label}
        </Link>
      </li>
    );
  }

  return null;
}

export default function MobileNav({ navigation, isOpen, onClose }) {
  if (!isOpen || !navigation || !navigation.length) {
    return null;
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.drawer}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.drawerHeader}>
          <h3 className={styles.drawerTitle}>Navigation</h3>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <nav className={styles.navigation} aria-label="Mobile navigation">
          <ul className={styles.navigationList}>
            {navigation.map((item, idx) => (
              <MobileNavItem key={idx} item={item} />
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}