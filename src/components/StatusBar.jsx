import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

export function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <span>9:41</span>
      <div className="status-bar-icons">
        <Signal size={13} strokeWidth={2.2} />
        <Wifi size={13} strokeWidth={2.2} />
        <Battery size={15} strokeWidth={2.2} />
      </div>
    </div>
  );
}
