import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Twitter, Linkedin, Dribbble, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 py-16 px-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <span className="text-xl font-bold text-gray-900 dark:text-white">Palladium</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
              Empowering businesses with innovative solutions. Let&apos;s create something amazing together.
            </p>
            <div className="flex space-x-3">
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <Twitter className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <Dribbble className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <Instagram className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Sitemap */}
          <div className="w-full">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-6">Sitemap</h4>
            <ul className="space-y-4 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 text-gray-600 dark:text-gray-400">
              <li>
                <Link href="#contact" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="#work" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center">
          <p className="text-gray-500 dark:text-gray-400">©2025 OryenSolutions. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}
