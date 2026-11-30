import type { StyleObject } from '../../src'

export type ConversionCase = {
  name: string
  style: StyleObject
  className: string
  declarations?: Array<[property: string, value: string]>
}

export const conversionCases: ConversionCase[] = [
  {
    name: 'a color from a variable',
    style: { color: 'var(--ink)' },
    className: 'text-(--ink)',
    declarations: [['color', 'var(--ink)']]
  },
  {
    name: 'a font size from a variable, which the text utility reads as a color untyped',
    style: { fontSize: 'var(--size)' },
    className: 'text-(length:--size)',
    declarations: [['font-size', 'var(--size)']]
  },
  {
    name: 'a font family from a variable, which the font utility reads as a weight untyped',
    style: { fontFamily: 'var(--family)' },
    className: 'font-(family-name:--family)',
    declarations: [['font-family', 'var(--family)']]
  },
  {
    name: 'a font weight from a variable',
    style: { fontWeight: 'var(--weight)' },
    className: 'font-(--weight)',
    declarations: [['font-weight', 'var(--weight)']]
  },
  {
    name: 'a border width from a variable, which the border utility reads as a color untyped',
    style: { borderWidth: 'var(--edge)' },
    className: 'border-(length:--edge)',
    declarations: [['border-width', 'var(--edge)']]
  },
  {
    name: 'one side’s border width from a variable',
    style: { borderTopWidth: 'var(--top)' },
    className: 'border-t-(length:--top)',
    declarations: [['border-top-width', 'var(--top)']]
  },
  {
    name: 'outline, stroke, and decoration widths from a variable',
    style: {
      outlineWidth: 'var(--ring)',
      strokeWidth: 'var(--line)',
      textDecorationThickness: 'var(--rule)'
    },
    className: 'outline-(length:--ring) stroke-(length:--line) decoration-(length:--rule)',
    declarations: [
      ['outline-width', 'var(--ring)'],
      ['stroke-width', 'var(--line)'],
      ['text-decoration-thickness', 'var(--rule)']
    ]
  },
  {
    name: 'radius on the theme scale',
    style: { borderRadius: '12px' },
    className: 'rounded-xl',
    declarations: [['border-radius', 'var(--radius-xl)']]
  },
  {
    name: 'radius on the spacing grid but off the theme scale',
    style: { borderRadius: '20px' },
    className: 'rounded-[20px]',
    declarations: [['border-radius', '20px']]
  },
  {
    name: 'corners on the theme scale',
    style: { borderRadius: '32px 32px 6px 6px' },
    className: 'rounded-t-4xl rounded-b-md',
    declarations: [
      ['border-top-left-radius', 'var(--radius-4xl)'],
      ['border-bottom-right-radius', 'var(--radius-md)']
    ]
  },
  {
    name: 'common object styles',
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 16,
      width: '37px',
      backgroundColor: 'oklch(62.3% 0.214 259.815)',
      color: 'white',
      WebkitLineClamp: 3
    },
    className: 'flex p-4 justify-center items-center w-[37px] text-white bg-blue-500 line-clamp-3',
    declarations: [
      ['display', 'flex'],
      ['padding', 'calc(var(--spacing)*4)'],
      ['justify-content', 'center'],
      ['align-items', 'center'],
      ['width', '37px'],
      ['color', 'var(--color-white)'],
      ['background-color', 'var(--color-blue-500)']
    ]
  },
  {
    name: 'box shorthand axis compression',
    style: { padding: '16px 8px', margin: '0 auto' },
    className: 'my-0 mx-auto py-4 px-2',
    declarations: [
      ['margin-inline', 'auto'],
      ['padding-inline', 'calc(var(--spacing)*2)']
    ]
  },
  {
    name: 'negative spacing',
    style: { marginTop: -16, left: '-8px' },
    className: '-left-2 -mt-4',
    declarations: [
      ['left', 'calc(var(--spacing)*-2)'],
      ['margin-top', 'calc(var(--spacing)*-4)']
    ]
  },
  {
    name: 'sizing aliases',
    style: { width: '100%', height: '100vh' },
    className: 'w-full h-screen',
    declarations: [
      ['width', '100%'],
      ['height', '100vh']
    ]
  },
  {
    name: 'arbitrary property fallback',
    style: { scrollTimelineName: '--x' },
    className: '[scroll-timeline-name:--x]',
    declarations: [['scroll-timeline-name', '--x']]
  },
  {
    name: 'simple transforms',
    style: { rotate: '45deg', scale: '1.05' },
    className: 'rotate-45 scale-105',
    declarations: [
      ['rotate', '45deg'],
      ['--tw-scale-x', '105%']
    ]
  }
]
