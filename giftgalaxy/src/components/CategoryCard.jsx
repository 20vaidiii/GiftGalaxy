import { Link } from 'react-router-dom'
import {
  Sparkles,
  Home,
  Headphones,
  Heart,
  Coffee,
  Palette,
  BookOpen,
  Gem,
  ArrowRight,
} from 'lucide-react'

const iconMap = {
  Sparkles,
  Home,
  Headphones,
  Heart,
  Coffee,
  Palette,
  BookOpen,
  Gem,
}

export default function CategoryCard({ category }) {
  const Icon = iconMap[category.icon] || Sparkles

  return (
    <Link
      to={`/recommendations?category=${encodeURIComponent(category.name)}`}
      className={`group flex flex-col justify-between rounded-3xl bg-gradient-to-br ${category.color} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(95,60,50,0.09)]`}
    >
      <div>
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105"
          style={{ color: category.accent }}
        >
          <Icon size={22} />
        </div>
        <h3 className="font-serif text-xl font-medium text-[#40302D]">{category.name}</h3>
        <p className="mt-1.5 text-sm leading-6 text-[#735D57]">{category.description}</p>
      </div>

      <div
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
        style={{ color: category.accent }}
      >
        <span>Explore</span>
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  )
}
