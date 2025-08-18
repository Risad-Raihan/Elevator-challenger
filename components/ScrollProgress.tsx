'use client'

import { useEffect, useState } from 'react'

export default function ScrollProgress() {
	const [progress, setProgress] = useState(0)

	useEffect(() => {
		const update = () => {
			const { scrollTop, scrollHeight, clientHeight } = document.documentElement
			const max = Math.max(scrollHeight - clientHeight, 1)
			setProgress((scrollTop / max) * 100)
		}
		update()
		window.addEventListener('scroll', update, { passive: true })
		window.addEventListener('resize', update)
		return () => {
			window.removeEventListener('scroll', update)
			window.removeEventListener('resize', update)
		}
	}, [])

	return (
		<div
			style={{ width: `${progress}%` }}
			className="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-primary to-accent z-[60] pointer-events-none transition-[width] duration-150 ease-out"
		/>
	)
} 