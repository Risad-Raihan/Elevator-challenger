'use client'

import { HTMLAttributes, useEffect, useRef } from 'react'

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
	delayMs?: number
}

export default function Reveal({ delayMs = 0, className = '', style, children, ...props }: RevealProps) {
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((e) => {
					if (e.isIntersecting) {
						el.classList.add('in-view')
					}
				})
			},
			{ rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
		)
		io.observe(el)
		return () => io.disconnect()
	}, [])

	return (
		<div
			ref={ref}
			className={`reveal ${className}`}
			style={{ ...(style || {}), transitionDelay: `${delayMs}ms` }}
			{...props}
		>
			{children}
		</div>
	)
} 