import React from 'react';

interface IPhoneIconProps {
    variant: 'outgoing' | 'incoming';
    size?: number;
    color?: string;
}
const PhoneIcon: React.FC<IPhoneIconProps> = ({ variant, size = 12, color = "#ffffff" }) => {
  const commonProps = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: color,
    stroke: color,
    strokeWidth: "1",
    strokeLinecap: "round" as "round",
    strokeLinejoin: "round" as "round",
    style: { width: `${size}px`, height: `${size}px` }
  };

  // Common phone body path used in all variants
  const phoneBody = (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  );

  const renderVariant = () => {
    switch (variant) {
      case 'outgoing':
        return (
          <>
            {phoneBody}
            <polyline points="22 8 22 2 16 2" fill="none" />
            <line x1="16" x2="22" y1="8" y2="2" stroke={color} fill="none" />
          </>
        );
      case 'incoming':
        return (
          <>
            {phoneBody}
            <polyline points="16 2 16 8 22 8" fill="none" />
            <line x1="22" x2="16" y1="2" y2="8" stroke={color} fill="none" />
          </>
        );
      default:
        return phoneBody;
    }
  };

  return (
    <svg {...commonProps}>
      {renderVariant()}
    </svg>
  );
};

export default PhoneIcon;