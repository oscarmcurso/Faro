import {
  IconCalendarEvent,
  IconChartBar,
  IconHeartbeat,
  IconMicrophone,
  IconNotes,
  IconPill,
  IconStethoscope,
  IconTarget,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'

// Esta página enseña los valores que trae Tailwind por defecto.
// No son todavía los valores de Jonas: los nombres como primary o danger
// llegarán cuando definamos los fundamentos del design system.
//
// Las clases van escritas enteras (por ejemplo 'bg-red-500') porque Tailwind
// solo genera las clases que encuentra escritas tal cual en el código.

const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

const colors = [
  { name: 'red', classes: ['bg-red-50', 'bg-red-100', 'bg-red-200', 'bg-red-300', 'bg-red-400', 'bg-red-500', 'bg-red-600', 'bg-red-700', 'bg-red-800', 'bg-red-900', 'bg-red-950'] },
  { name: 'orange', classes: ['bg-orange-50', 'bg-orange-100', 'bg-orange-200', 'bg-orange-300', 'bg-orange-400', 'bg-orange-500', 'bg-orange-600', 'bg-orange-700', 'bg-orange-800', 'bg-orange-900', 'bg-orange-950'] },
  { name: 'amber', classes: ['bg-amber-50', 'bg-amber-100', 'bg-amber-200', 'bg-amber-300', 'bg-amber-400', 'bg-amber-500', 'bg-amber-600', 'bg-amber-700', 'bg-amber-800', 'bg-amber-900', 'bg-amber-950'] },
  { name: 'yellow', classes: ['bg-yellow-50', 'bg-yellow-100', 'bg-yellow-200', 'bg-yellow-300', 'bg-yellow-400', 'bg-yellow-500', 'bg-yellow-600', 'bg-yellow-700', 'bg-yellow-800', 'bg-yellow-900', 'bg-yellow-950'] },
  { name: 'lime', classes: ['bg-lime-50', 'bg-lime-100', 'bg-lime-200', 'bg-lime-300', 'bg-lime-400', 'bg-lime-500', 'bg-lime-600', 'bg-lime-700', 'bg-lime-800', 'bg-lime-900', 'bg-lime-950'] },
  { name: 'green', classes: ['bg-green-50', 'bg-green-100', 'bg-green-200', 'bg-green-300', 'bg-green-400', 'bg-green-500', 'bg-green-600', 'bg-green-700', 'bg-green-800', 'bg-green-900', 'bg-green-950'] },
  { name: 'emerald', classes: ['bg-emerald-50', 'bg-emerald-100', 'bg-emerald-200', 'bg-emerald-300', 'bg-emerald-400', 'bg-emerald-500', 'bg-emerald-600', 'bg-emerald-700', 'bg-emerald-800', 'bg-emerald-900', 'bg-emerald-950'] },
  { name: 'teal', classes: ['bg-teal-50', 'bg-teal-100', 'bg-teal-200', 'bg-teal-300', 'bg-teal-400', 'bg-teal-500', 'bg-teal-600', 'bg-teal-700', 'bg-teal-800', 'bg-teal-900', 'bg-teal-950'] },
  { name: 'cyan', classes: ['bg-cyan-50', 'bg-cyan-100', 'bg-cyan-200', 'bg-cyan-300', 'bg-cyan-400', 'bg-cyan-500', 'bg-cyan-600', 'bg-cyan-700', 'bg-cyan-800', 'bg-cyan-900', 'bg-cyan-950'] },
  { name: 'sky', classes: ['bg-sky-50', 'bg-sky-100', 'bg-sky-200', 'bg-sky-300', 'bg-sky-400', 'bg-sky-500', 'bg-sky-600', 'bg-sky-700', 'bg-sky-800', 'bg-sky-900', 'bg-sky-950'] },
  { name: 'blue', classes: ['bg-blue-50', 'bg-blue-100', 'bg-blue-200', 'bg-blue-300', 'bg-blue-400', 'bg-blue-500', 'bg-blue-600', 'bg-blue-700', 'bg-blue-800', 'bg-blue-900', 'bg-blue-950'] },
  { name: 'indigo', classes: ['bg-indigo-50', 'bg-indigo-100', 'bg-indigo-200', 'bg-indigo-300', 'bg-indigo-400', 'bg-indigo-500', 'bg-indigo-600', 'bg-indigo-700', 'bg-indigo-800', 'bg-indigo-900', 'bg-indigo-950'] },
  { name: 'violet', classes: ['bg-violet-50', 'bg-violet-100', 'bg-violet-200', 'bg-violet-300', 'bg-violet-400', 'bg-violet-500', 'bg-violet-600', 'bg-violet-700', 'bg-violet-800', 'bg-violet-900', 'bg-violet-950'] },
  { name: 'purple', classes: ['bg-purple-50', 'bg-purple-100', 'bg-purple-200', 'bg-purple-300', 'bg-purple-400', 'bg-purple-500', 'bg-purple-600', 'bg-purple-700', 'bg-purple-800', 'bg-purple-900', 'bg-purple-950'] },
  { name: 'fuchsia', classes: ['bg-fuchsia-50', 'bg-fuchsia-100', 'bg-fuchsia-200', 'bg-fuchsia-300', 'bg-fuchsia-400', 'bg-fuchsia-500', 'bg-fuchsia-600', 'bg-fuchsia-700', 'bg-fuchsia-800', 'bg-fuchsia-900', 'bg-fuchsia-950'] },
  { name: 'pink', classes: ['bg-pink-50', 'bg-pink-100', 'bg-pink-200', 'bg-pink-300', 'bg-pink-400', 'bg-pink-500', 'bg-pink-600', 'bg-pink-700', 'bg-pink-800', 'bg-pink-900', 'bg-pink-950'] },
  { name: 'rose', classes: ['bg-rose-50', 'bg-rose-100', 'bg-rose-200', 'bg-rose-300', 'bg-rose-400', 'bg-rose-500', 'bg-rose-600', 'bg-rose-700', 'bg-rose-800', 'bg-rose-900', 'bg-rose-950'] },
  { name: 'slate', classes: ['bg-slate-50', 'bg-slate-100', 'bg-slate-200', 'bg-slate-300', 'bg-slate-400', 'bg-slate-500', 'bg-slate-600', 'bg-slate-700', 'bg-slate-800', 'bg-slate-900', 'bg-slate-950'] },
  { name: 'gray', classes: ['bg-gray-50', 'bg-gray-100', 'bg-gray-200', 'bg-gray-300', 'bg-gray-400', 'bg-gray-500', 'bg-gray-600', 'bg-gray-700', 'bg-gray-800', 'bg-gray-900', 'bg-gray-950'] },
  { name: 'zinc', classes: ['bg-zinc-50', 'bg-zinc-100', 'bg-zinc-200', 'bg-zinc-300', 'bg-zinc-400', 'bg-zinc-500', 'bg-zinc-600', 'bg-zinc-700', 'bg-zinc-800', 'bg-zinc-900', 'bg-zinc-950'] },
  { name: 'neutral', classes: ['bg-neutral-50', 'bg-neutral-100', 'bg-neutral-200', 'bg-neutral-300', 'bg-neutral-400', 'bg-neutral-500', 'bg-neutral-600', 'bg-neutral-700', 'bg-neutral-800', 'bg-neutral-900', 'bg-neutral-950'] },
  { name: 'stone', classes: ['bg-stone-50', 'bg-stone-100', 'bg-stone-200', 'bg-stone-300', 'bg-stone-400', 'bg-stone-500', 'bg-stone-600', 'bg-stone-700', 'bg-stone-800', 'bg-stone-900', 'bg-stone-950'] },
  { name: 'mauve', classes: ['bg-mauve-50', 'bg-mauve-100', 'bg-mauve-200', 'bg-mauve-300', 'bg-mauve-400', 'bg-mauve-500', 'bg-mauve-600', 'bg-mauve-700', 'bg-mauve-800', 'bg-mauve-900', 'bg-mauve-950'] },
  { name: 'olive', classes: ['bg-olive-50', 'bg-olive-100', 'bg-olive-200', 'bg-olive-300', 'bg-olive-400', 'bg-olive-500', 'bg-olive-600', 'bg-olive-700', 'bg-olive-800', 'bg-olive-900', 'bg-olive-950'] },
  { name: 'mist', classes: ['bg-mist-50', 'bg-mist-100', 'bg-mist-200', 'bg-mist-300', 'bg-mist-400', 'bg-mist-500', 'bg-mist-600', 'bg-mist-700', 'bg-mist-800', 'bg-mist-900', 'bg-mist-950'] },
  { name: 'taupe', classes: ['bg-taupe-50', 'bg-taupe-100', 'bg-taupe-200', 'bg-taupe-300', 'bg-taupe-400', 'bg-taupe-500', 'bg-taupe-600', 'bg-taupe-700', 'bg-taupe-800', 'bg-taupe-900', 'bg-taupe-950'] },
]

const spacing = [
  { name: '0', value: '0', className: 'w-0' },
  { name: 'px', value: '1px', className: 'w-px' },
  { name: '0.5', value: '0.125rem', className: 'w-0.5' },
  { name: '1', value: '0.25rem', className: 'w-1' },
  { name: '1.5', value: '0.375rem', className: 'w-1.5' },
  { name: '2', value: '0.5rem', className: 'w-2' },
  { name: '2.5', value: '0.625rem', className: 'w-2.5' },
  { name: '3', value: '0.75rem', className: 'w-3' },
  { name: '3.5', value: '0.875rem', className: 'w-3.5' },
  { name: '4', value: '1rem', className: 'w-4' },
  { name: '5', value: '1.25rem', className: 'w-5' },
  { name: '6', value: '1.5rem', className: 'w-6' },
  { name: '7', value: '1.75rem', className: 'w-7' },
  { name: '8', value: '2rem', className: 'w-8' },
  { name: '9', value: '2.25rem', className: 'w-9' },
  { name: '10', value: '2.5rem', className: 'w-10' },
  { name: '11', value: '2.75rem', className: 'w-11' },
  { name: '12', value: '3rem', className: 'w-12' },
  { name: '14', value: '3.5rem', className: 'w-14' },
  { name: '16', value: '4rem', className: 'w-16' },
  { name: '20', value: '5rem', className: 'w-20' },
  { name: '24', value: '6rem', className: 'w-24' },
  { name: '28', value: '7rem', className: 'w-28' },
  { name: '32', value: '8rem', className: 'w-32' },
  { name: '36', value: '9rem', className: 'w-36' },
  { name: '40', value: '10rem', className: 'w-40' },
  { name: '44', value: '11rem', className: 'w-44' },
  { name: '48', value: '12rem', className: 'w-48' },
  { name: '52', value: '13rem', className: 'w-52' },
  { name: '56', value: '14rem', className: 'w-56' },
  { name: '60', value: '15rem', className: 'w-60' },
  { name: '64', value: '16rem', className: 'w-64' },
  { name: '72', value: '18rem', className: 'w-72' },
  { name: '80', value: '20rem', className: 'w-80' },
  { name: '96', value: '24rem', className: 'w-96' },
]

const radii = [
  { name: 'rounded-none', value: '0' },
  { name: 'rounded-xs', value: '0.125rem' },
  { name: 'rounded-sm', value: '0.25rem' },
  { name: 'rounded-md', value: '0.375rem' },
  { name: 'rounded-lg', value: '0.5rem' },
  { name: 'rounded-xl', value: '0.75rem' },
  { name: 'rounded-2xl', value: '1rem' },
  { name: 'rounded-3xl', value: '1.5rem' },
  { name: 'rounded-4xl', value: '2rem' },
  { name: 'rounded-full', value: 'calc(infinity * 1px)' },
]

const textSizes = [
  { name: 'text-xs', value: '0.75rem' },
  { name: 'text-sm', value: '0.875rem' },
  { name: 'text-base', value: '1rem' },
  { name: 'text-lg', value: '1.125rem' },
  { name: 'text-xl', value: '1.25rem' },
  { name: 'text-2xl', value: '1.5rem' },
  { name: 'text-3xl', value: '1.875rem' },
  { name: 'text-4xl', value: '2.25rem' },
  { name: 'text-5xl', value: '3rem' },
  { name: 'text-6xl', value: '3.75rem' },
  { name: 'text-7xl', value: '4.5rem' },
  { name: 'text-8xl', value: '6rem' },
  { name: 'text-9xl', value: '8rem' },
]

const icons = [
  { name: 'IconHeartbeat', Icon: IconHeartbeat },
  { name: 'IconPill', Icon: IconPill },
  { name: 'IconCalendarEvent', Icon: IconCalendarEvent },
  { name: 'IconStethoscope', Icon: IconStethoscope },
  { name: 'IconMicrophone', Icon: IconMicrophone },
  { name: 'IconNotes', Icon: IconNotes },
  { name: 'IconTarget', Icon: IconTarget },
  { name: 'IconChartBar', Icon: IconChartBar },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function App() {
  return (
    <main className="mx-auto max-w-6xl p-8 text-neutral-900">
      <h1 className="text-4xl font-bold">Tailwind</h1>
      <p className="mt-2 text-neutral-600">
        Valores que trae Tailwind por defecto. Todavía no son los de Jonas.
      </p>

      <Section title="Paleta de color">
        <div className="space-y-2">
          <div className="grid grid-cols-[6rem_repeat(11,1fr)] gap-1 text-xs text-neutral-500">
            <span />
            {shades.map((shade) => (
              <span key={shade} className="text-center">
                {shade}
              </span>
            ))}
          </div>
          {colors.map((color) => (
            <div key={color.name} className="grid grid-cols-[6rem_repeat(11,1fr)] items-center gap-1">
              <span className="text-sm font-medium">{color.name}</span>
              {color.classes.map((className) => (
                <div key={className} title={className} className={`h-10 rounded-md ${className}`} />
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Espaciado">
        <div className="space-y-1">
          {spacing.map((step) => (
            <div key={step.name} className="flex items-center gap-4 text-sm">
              <span className="w-12 font-mono">{step.name}</span>
              <span className="w-20 font-mono text-neutral-500">{step.value}</span>
              <div className={`h-4 bg-sky-500 ${step.className}`} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radios">
        <div className="flex flex-wrap gap-6">
          {radii.map((radius) => (
            <div key={radius.name} className="text-center text-sm">
              <div className={`size-20 border-2 border-neutral-400 bg-neutral-100 ${radius.name}`} />
              <p className="mt-2 font-mono">{radius.name}</p>
              <p className="font-mono text-neutral-500">{radius.value}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tamaños de texto">
        <div className="space-y-3">
          {textSizes.map((size) => (
            <div key={size.name} className="flex items-baseline gap-4">
              <span className="w-44 shrink-0 font-mono text-sm text-neutral-500">
                {size.name} · {size.value}
              </span>
              <span className={`truncate ${size.name}`}>Jonas DS</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Iconos de Tabler">
        <div className="grid grid-cols-8 gap-4">
          {icons.map(({ name, Icon }) => (
            <div key={name} className="flex flex-col items-center gap-2 text-center">
              <Icon size={32} stroke={1.5} />
              <span className="font-mono text-xs break-all">{name}</span>
            </div>
          ))}
        </div>
      </Section>
    </main>
  )
}

export default App
