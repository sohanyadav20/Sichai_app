import React from 'react';
import logo from '../assets/logo.png';

// Browser ko logo pehle se hi download karwa do, taaki print dabate hi ready mile
if (typeof Image !== 'undefined') {
  const preload = new Image();
  preload.src = logo;
}

// Printed page ke sabse upar aane wala logo (screen par parent `.print-only-header` chhupa rehta hai)
export default function PrintLogo() {
  return <img className="print-logo" src={logo} alt="Kishan Seva Jaldhara" />;
}
