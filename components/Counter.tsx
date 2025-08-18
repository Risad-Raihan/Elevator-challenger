'use client'

import { useEffect, useRef, useState } from 'react'

type CounterProps = {
	to: number
	durationMs?: number
	decimals?: number
	prefix?: string
	suffix?: string
	className?: string
}

export default function Counter({
	to,
	durationMs = 1200,
	decimals = 0,
	prefix = '',
	suffix = '',
	className = '',
}: CounterProps) {
	const [value, setValue] = useState(0)
	const ref = useRef<HTMLSpanElement>(null)

	useEffect(() => {
		let raf = 0
		let start = 0
		const step = (ts: number) => {
			if (!start) start = ts
			const progress = Math.min((ts - start) / durationMs, 1)
			// easeOutCubic for a smoother finish
			const eased = 1 - Math.pow(1 - progress, 3)
			setValue(to * eased)
			if (progress < 1) raf = requestAnimationFrame(step)
		}
		const io = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					raf = requestAnimationFrame(step)
					io.disconnect()
				}
			},
			{ threshold: 0.2 }
		)
		if (ref.current) io.observe(ref.current)
		return () => cancelAnimationFrame(raf)
	}, [to, durationMs])

	const formatted = (() => {
		const factor = Math.pow(10, decimals)
		const rounded = Math.round(value * factor) / factor
		return decimals > 0 ? rounded.toFixed(decimals) : Math.round(rounded).toString()
	})()

	return (
		<span ref={ref} className={className}>
			{prefix}
			{formatted}
			{suffix}
		</span>
	)
} 