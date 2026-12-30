/**
 * Icons of the Pro version's blocks, for the dashboard's Blocks and Demos pages.
 * They are the icons the blocks have in Pro, except Share Locker: its padlock would read as a
 * locked feature of this plugin, so an eye stands for it here.
 */
const LineIcon = ({ children }) => (
	<svg xmlns='http://www.w3.org/2000/svg' className='bssbLineIcon' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
		{children}
	</svg>
);

export const shareCountIcon = <LineIcon>
	<circle cx='18' cy='5' r='3' />
	<circle cx='6' cy='12' r='3' />
	<circle cx='18' cy='19' r='3' />
	<line x1='8.59' y1='13.51' x2='15.42' y2='17.49' />
	<line x1='15.41' y1='6.51' x2='8.59' y2='10.49' />
</LineIcon>;

export const shareModalIcon = <LineIcon>
	<path d='M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8' />
	<polyline points='16 6 12 2 8 6' />
	<line x1='12' y1='2' x2='12' y2='15' />
</LineIcon>;

export const floatingBarIcon = <LineIcon>
	<rect x='3' y='4' width='4' height='16' rx='1' />
	<line x1='11' y1='7' x2='20' y2='7' />
	<line x1='11' y1='12' x2='20' y2='12' />
	<line x1='11' y1='17' x2='17' y2='17' />
</LineIcon>;

const bubble = <path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' />;

export const clickToShareIcon = <LineIcon>
	{bubble}
	<line x1='8' y1='10' x2='14' y2='10' />
	<line x1='8' y1='13' x2='12' y2='13' />
</LineIcon>;

export const clickToChatIcon = <LineIcon>
	{bubble}
	<circle cx='8.5' cy='11.5' r='0.6' fill='currentColor' />
	<circle cx='12' cy='11.5' r='0.6' fill='currentColor' />
	<circle cx='15.5' cy='11.5' r='0.6' fill='currentColor' />
</LineIcon>;

export const followButtonsIcon = <LineIcon>
	<path d='M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' />
	<circle cx='8.5' cy='7' r='4' />
	<line x1='20' y1='8' x2='20' y2='14' />
	<line x1='23' y1='11' x2='17' y2='11' />
</LineIcon>;

export const shareCardIcon = <LineIcon>
	<rect x='3' y='4' width='18' height='16' rx='2' />
	<rect x='6' y='7' width='7' height='7' rx='1' />
	<line x1='15' y1='8' x2='18' y2='8' />
	<line x1='15' y1='11' x2='18' y2='11' />
	<line x1='6' y1='17' x2='18' y2='17' />
</LineIcon>;

export const qrCodeIcon = <LineIcon>
	<rect x='3' y='3' width='7' height='7' rx='1' />
	<rect x='14' y='3' width='7' height='7' rx='1' />
	<rect x='3' y='14' width='7' height='7' rx='1' />
	<path d='M14 14h3v3M20 14v3M14 20h3M20 20h1' />
</LineIcon>;

export const highlightShareIcon = <LineIcon>
	<path d='M4 20h4l10-10a2.83 2.83 0 0 0-4-4L4 16v4z' />
	<line x1='13.5' y1='6.5' x2='17.5' y2='10.5' />
	<line x1='3' y1='22' x2='21' y2='22' />
</LineIcon>;

export const revealIcon = <LineIcon>
	<path d='M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z' />
	<circle cx='12' cy='12' r='3' />
</LineIcon>;

export const aiShareIcon = <LineIcon>
	<path d='M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z' />
	<path d='M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z' />
	<path d='M5 16.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z' />
</LineIcon>;

// Links on a block card. Kept here, because importing bpl-tools/utils/icons.js puts all its icons in the build.
export const demoIcon = <LineIcon>
	<path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' />
	<polyline points='15 3 21 3 21 9' />
	<line x1='10' y1='14' x2='21' y2='3' />
</LineIcon>;

export const docsIcon = <LineIcon>
	<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
	<path d='M14 2v6h6M8 13h8M8 17h5' />
</LineIcon>;
