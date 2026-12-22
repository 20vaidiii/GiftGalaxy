import { Sparkles, Home } from 'lucide-react'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FDECE6] via-[#FFF8F3] to-[#ECF7FA] px-5 pt-24 text-center">
      <div className="max-w-lg">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#8C5B54] shadow-sm">
          <Sparkles size={14} className="text-[#E34B9D]" />
          Lost in the Galaxy
        </div>

        <h1 className="galaxy-gradient-text font-serif text-8xl font-semibold sm:text-9xl">
          404
        </h1>

        <h2 className="mt-4 font-serif text-3xl text-[#40302D]">
          This Star Doesn’t Exist
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#806B65]">
          The page you’re looking for drifted out of orbit. Let’s guide you back to thoughtful gift ideas.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/" variant="gradient" size="lg">
            <Home size={17} />
            Back to Home
          </Button>
          <Button to="/recommendations" variant="secondary" size="lg">
            Explore Gifts
          </Button>
        </div>
      </div>
    </main>
  )
}
