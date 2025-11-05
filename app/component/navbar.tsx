import { ModeToggle } from '@/components/theme-toggle'
import { Book, Home } from 'lucide-react'
import Link from 'next/link'

const Links = [
  {
    name: 'Home',
    icon: Home,
    url: '/'
  },
  {
    name: 'Blog',
    icon: Book,
    url: '/blog'
  }
]

const Navbar = () => {
  return (
    <div className="max-w-24 flex gap-6 items-center justify-between mx-auto rounded-3xl dark:text-white dark:bg-neutral-900 p-2">
      <div className="flex gap-4">
        {Links.map((l) => (
          <Link key={l.name} href={l.url} className="p-1">
            <l.icon className="w-5 h-5" />
          </Link>
        ))}
      </div>
      <ModeToggle />
    </div>
  )
}

export default Navbar
