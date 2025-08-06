"use client"

import { Button } from "@/components/ui/button"
import { Menu, Moon, Sun, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"


interface HeaderProps {
    isDarkMode: boolean
    toggleDarkMode: () => void
}

export default function Navbar({ isDarkMode, toggleDarkMode }: HeaderProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    return (
        <header className="sticky top-5 z-50 rounded-full max-sm:mx-5 lg:mx-20 bg-gray-50 dark:bg-gray-900/95 backdrop-blur-sm border border-gray-50 dark:border-gray-800">
            <div className="container mx-auto px-6 py-2">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center space-x-3">
                        <span className="text-xl font-bold text-gray-900 dark:text-white"><Link href="/">Palladium</Link></span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex bg-gray-200 p-2 rounded-full items-center space-x-1">
                        {[
                            { href: "#about", label: "About us" },
                            { href: "#community", label: "Community" },
                            { href: "#work", label: "Work" },
                            { href: "#team", label: "Team" },
                            { href: "#pricing", label: "Pricing" },
                            { href: "#contact", label: "Contact" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="px-4 py-2 text-lg rounded-full text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right side buttons */}
                    <div className="flex items-center space-x-3">
                        <Button
                            variant="ghost"
                            className="hidden md:inline-flex text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 rounded-full px-6"
                        >
                            Sign In
                        </Button>
                        <Button className="hidden md:inline-flex bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 rounded-full px-6">
                            Sign Up
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleDarkMode}
                            className="rounded-full w-10 h-10 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden w-10 h-10 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </Button>
                    </div>
                </div>

                 {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-4 max-sm:overflow-hidden pb-4 border-t border-gray-100 dark:border-gray-800 pt-4">
            <div className="flex flex-col space-y-2">
              {[
                { href: "#about", label: "About us" },
                { href: "#services", label: "Services" },
                { href: "#work", label: "Work" },
                { href: "#team", label: "Team" },
                { href: "#pricing", label: "Pricing" },
                { href: "#awards", label: "Awards" },
                { href: "#contact", label: "Contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex space-x-3 pt-4 px-4">
                <Button variant="outline" size="sm" className="flex-1 rounded-full bg-transparent">
                  Sign In
                </Button>
                <Button
                  size="sm"
                  className="flex-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </nav>
        )}
            </div>
        </header>
    )
}