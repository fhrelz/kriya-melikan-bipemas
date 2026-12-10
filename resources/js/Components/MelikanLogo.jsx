import React from 'react';
import { assetUrl } from '../utils/assetUrl';

export default function MelikanLogo({ className = 'h-10', showText = true, variant = 'dark' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src={assetUrl('images/logo-melikan.png')}
        alt="Sentra Melikan Logo"
        className="h-full w-auto object-contain"
      />
    </div>
  );
}
