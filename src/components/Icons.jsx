// Own icon set: 24px grid, 1.8 stroke, round caps. Inline SVG only.
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };
const I = (children) => function Icon({ width = 24, height = 24, ...rest }) { return <svg {...base} width={width} height={height} {...rest}>{children}</svg>; };

export const IconChat = I(<><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></>);
export const IconArrow = I(<path d="M5 12h14M13 6l6 6-6 6" />);
export const IconCheck = I(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const IconMenu = I(<path d="M4 7h16M4 12h16M4 17h16" />);
export const IconClose = I(<path d="M6 6l12 12M18 6L6 18" />);
export const IconTv = I(<><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M8 21h8M12 17v4" /></>);
export const IconStick = I(<><rect x="3" y="9" width="14" height="7" rx="2" /><path d="M17 12.5h4M7 12.5h.01" /></>);
export const IconPhone = I(<><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 18h2" /></>);
export const IconLaptop = I(<><rect x="5" y="5" width="14" height="10" rx="1.5" /><path d="M3 19h18" /></>);
export const IconBox = I(<><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M7 13h4M17 13h.01" /></>);
export const IconGlobe = I(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>);
export const IconBall = I(<><circle cx="12" cy="12" r="9" /><path d="M12 8l3 2-1 4h-4l-1-4zM12 3v5M21 10l-6 0M18 19l-4-5M6 19l4-5M3 10l6 0" /></>);
export const IconFilm = I(<><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 4v16M16 4v16M4 9h4M16 9h4M4 15h4M16 15h4" /></>);
export const IconNews = I(<><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 9h8M8 13h8M8 16h4" /></>);
export const IconKids = I(<><circle cx="12" cy="9" r="4" /><path d="M5 20c1-4 4-6 7-6s6 2 7 6" /></>);
export const IconNote = I(<><path d="M9 18V6l10-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></>);
export const deviceIcon = { firestick: IconStick, 'android-tv': IconBox, 'samsung-tv': IconTv, 'lg-tv': IconTv, 'apple-tv': IconBox, 'mag-box': IconBox, iphone: IconPhone, 'android-phone': IconPhone, 'windows-pc': IconLaptop, mac: IconLaptop };
