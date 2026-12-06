interface IconProps {
	size?: number;
	className?: string;
}

const baseProps = (size: number, className?: string) => ({
	width: size,
	height: size,
	viewBox: '0 0 24 24',
	fill: 'none',
	stroke: 'currentColor',
	strokeWidth: 1.75,
	strokeLinecap: 'round' as const,
	strokeLinejoin: 'round' as const,
	'aria-hidden': true as const,
	className,
});

export function Phone({size = 18, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
		</svg>
	);
}

export function MapPin({size = 18, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
			<circle cx="12" cy="10" r="3" />
		</svg>
	);
}

export function Clock({size = 18, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<circle cx="12" cy="12" r="10" />
			<polyline points="12 6 12 12 16 14" />
		</svg>
	);
}

export function Instagram({size = 18, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
			<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
			<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
		</svg>
	);
}

export function ArrowRight({size = 18, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<path d="M5 12h14" />
			<path d="m12 5 7 7-7 7" />
		</svg>
	);
}

export function ArrowUpRight({size = 18, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<path d="M7 17 17 7" />
			<path d="M7 7h10v10" />
		</svg>
	);
}

export function MenuIcon({size = 22, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<line x1="4" x2="20" y1="7" y2="7" />
			<line x1="4" x2="20" y1="12" y2="12" />
			<line x1="4" x2="20" y1="17" y2="17" />
		</svg>
	);
}

export function CloseIcon({size = 22, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<path d="M18 6 6 18" />
			<path d="m6 6 12 12" />
		</svg>
	);
}

export function ChevronLeft({size = 22, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<path d="m15 18-6-6 6-6" />
		</svg>
	);
}

export function ChevronRight({size = 22, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<path d="m9 18 6-6-6-6" />
		</svg>
	);
}

export function Sun({size = 18, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2" />
			<path d="M12 20v2" />
			<path d="m4.93 4.93 1.41 1.41" />
			<path d="m17.66 17.66 1.41 1.41" />
			<path d="M2 12h2" />
			<path d="M20 12h2" />
			<path d="m6.34 17.66-1.41 1.41" />
			<path d="m19.07 4.93-1.41 1.41" />
		</svg>
	);
}

export function Moon({size = 18, className}: IconProps) {
	return (
		<svg {...baseProps(size, className)}>
			<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
		</svg>
	);
}
