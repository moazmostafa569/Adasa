function IconWrapper({
  children,
  className = '',
  width = '24',
  height = '24',
  fill = 'none',
  stroke = 'currentColor',
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      fill={fill}
      stroke={stroke}
      viewBox='0 0 24 24'
      aria-hidden='true'
    >
      {children}
    </svg>
  )
}

export function ArrowLeftIcon({ className = '', width = '24', height = '24' }) {
  return (
    <IconWrapper className={className} width={width} height={height}>
      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M15 19l-7-7 7-7' />
    </IconWrapper>
  )
}

export function ArrowRightIcon({ className = '', width = '24', height = '24' }) {
  return (
    <IconWrapper className={className} width={width} height={height}>
      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M17 8l4 4m0 0l-4 4m4-4H3' />
    </IconWrapper>
  )
}

export function BlogIcon({ className = '', width = '24', height = '24' }) {
  return (
    <IconWrapper className={className} width={width} height={height}>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z'
      />
    </IconWrapper>
  )
}

export function ClockIcon({ className = '', width = '24', height = '24' }) {
  return (
    <IconWrapper className={className} width={width} height={height}>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M12 8v4l2.5 2.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
      />
    </IconWrapper>
  )
}

export function MailIcon({ className = '', width = '24', height = '24' }) {
  return (
    <IconWrapper className={className} width={width} height={height}>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
      />
    </IconWrapper>
  )
}

export function SearchIcon({ className = '', width = '24', height = '24' }) {
  return (
    <IconWrapper className={className} width={width} height={height}>
      <path
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2'
        d='M21 21l-4.35-4.35m1.85-4.4a6.75 6.75 0 11-13.5 0 6.75 6.75 0 0113.5 0z'
      />
    </IconWrapper>
  )
}
