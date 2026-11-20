import type { Config } from "tailwindcss";
import tailwindAnimate from "tailwindcss-animate";

export default {
  darkMode: "class", // `.dark` on <html> (next-themes). Keep as a plain string: the shadcn CLI once rewrote it to ["class", "class"], which broke every dark: style.
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			primary: {
  				DEFAULT: '#d16527',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			primaryhover: '#b3521a',
  			ember: '#f2a13a',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			blackOne: '#121212',
  			blackTwo: '#181818',
  			whiteOne: '#ffffff',
  			whiteTwo: '#f9f9f9'
  		},
  		fontFamily: {
  			// Body text, labels, buttons, inputs: Merriweather (same as font-serif). Headings use font-display.
  			sans: [
  				'var(--font-merriweather)',
  				'ui-serif',
  				'Georgia',
  				'serif'
  			],
  			display: [
  				'var(--font-alegreya)',
  				'ui-serif',
  				'Georgia',
  				'serif'
  			],
  			serif: [
  				'var(--font-merriweather)',
  				'ui-serif',
  				'Georgia',
  				'serif'
  			]
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		boxShadow: {
  			'dark': '0 2px 50px rgba(0, 0, 0, 0.7)'
  		},
  		animation: {
  			'spin-wheel': 'spin 24s linear infinite',
  			'spin-orbit': 'spin 60s linear infinite reverse',
  			'spin-badge': 'spin 18s linear infinite',
  			'spin-fan': 'spin 3s linear infinite',
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		},
  		minHeight: {
  			// Viewport minus HeaderTop (48px) + Header (99px) at xl, so header + hero fill one screen
  			hero: 'calc(100svh - 9.25rem)'
  		},
  		screens: {
  			xs: '475px'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		}
  	}
  },
  plugins: [tailwindAnimate],
} satisfies Config;
