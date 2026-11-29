import React from 'react';
import { RadarIcon } from './RadarIcon';

interface TrayAlertIconProps {
  size?: number;
  alertActive: boolean;
  className?: string;
}

/**
 * Renders the unified RadarIcon with an optional subtle CSS radar ping ring
 * and ambient pink-pearl glow when a new high-confidence streamer match arrives.
 */
export const TrayAlertIcon: React.FC<TrayAlertIconProps> = ({
  size = 18,
  alertActive,
  className = '',
}) => {
  const large = size >= 32;

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {alertActive && (
        <>
          <span
            aria-hidden="true"
            className={`tray-glow-halo pointer-events-none absolute bg-[#FF5CA8]/30 ${
              large
                ? '-inset-3 rounded-2xl blur-[12px]'
                : '-inset-1.5 rounded-lg blur-[5px]'
            }`}
          />
          <span
            aria-hidden="true"
            className={`tray-ping-ring pointer-events-none absolute border border-[#FFA6D2]/85 ${
              large ? '-inset-1 rounded-xl' : '-inset-0.5 rounded-md'
            }`}
          />
        </>
      )}
      <RadarIcon size={size} className="relative z-10" />
    </span>
  );
};
