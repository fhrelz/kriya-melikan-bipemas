import React from 'react';
import { assetUrl } from '../utils/assetUrl';

export default function ApplicationLogo(props) {
    return (
        <img
            src={assetUrl('images/logo-melikan.png')}
            alt="Sentra Melikan Logo"
            {...props}
            className={`object-contain ${props.className || 'h-12 w-auto'}`}
        />
    );
}
