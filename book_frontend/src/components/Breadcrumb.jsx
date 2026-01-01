import React from 'react';
import { useBreadcrumb } from '@docusaurus/theme-common';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './Breadcrumb.module.css';

function BreadcrumbItem({ isLast, href, label }) {
  if (isLast) {
    return (
      <li className="breadcrumb__item">
        <span aria-current="page" className="breadcrumb__link">
          {label}
        </span>
      </li>
    );
  }

  return (
    <li className="breadcrumb__item">
      <Link href={href} className="breadcrumb__link">
        {label}
      </Link>
    </li>
  );
}

export default function Breadcrumb() {
  const { breadcrumbs } = useBreadcrumb();

  if (breadcrumbs.length <= 1) {
    return null;
  }

  return (
    <nav className="breadcrumb" aria-label="breadcrumbs">
      <ul className="breadcrumb__list">
        {breadcrumbs.map((item, idx) => (
          <BreadcrumbItem
            key={idx}
            isLast={idx === breadcrumbs.length - 1}
            href={item.href}
            label={item.label}
          />
        ))}
      </ul>
    </nav>
  );
}