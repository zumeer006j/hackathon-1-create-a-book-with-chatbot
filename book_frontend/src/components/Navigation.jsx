import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';

import styles from './Navigation.module.css';

function NavigationItem({ item, isSubItem = false }) {
  const { pathname } = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);

  const { type, label, href, to, children, collapsed } = item;

  if (type === 'category') {
    const isActive = children?.some(child =>
      (child.href && pathname.startsWith(child.href)) ||
      (child.to && pathname.startsWith(child.to))
    );

    const hasActiveChild = children?.some(child =>
      pathname === child.href || pathname === child.to
    );

    return (
      <li className={clsx(styles.navItem, styles.navCategory, {
        [styles.navCategoryActive]: isActive,
        [styles.navCategoryExpanded]: isExpanded || !collapsed,
        [styles.navCategorySubItem]: isSubItem
      })}>
        <button
          className={styles.navCategoryButton}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded || !collapsed}
        >
          <span className={styles.navCategoryLabel}>{label}</span>
          <span className={clsx(styles.navCategoryChevron, {
            [styles.navCategoryChevronRotated]: isExpanded || !collapsed
          })}>
            ▼
          </span>
        </button>
        <ul className={styles.navCategoryItems}>
          {children?.map((child, idx) => (
            <NavigationItem
              key={idx}
              item={child}
              isSubItem={true}
            />
          ))}
        </ul>
      </li>
    );
  }

  if (type === 'link') {
    const isActive = pathname === href || pathname === to;

    return (
      <li className={clsx(styles.navItem, {
        [styles.navItemActive]: isActive,
        [styles.navItemSubItem]: isSubItem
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

export default function Navigation({ navigation }) {
  if (!navigation || !navigation.length) {
    return null;
  }

  return (
    <nav className={styles.navigation} aria-label="Main navigation">
      <ul className={styles.navigationList}>
        {navigation.map((item, idx) => (
          <NavigationItem key={idx} item={item} />
        ))}
      </ul>
    </nav>
  );
}