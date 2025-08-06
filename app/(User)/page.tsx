"use client"

import FAQSection from "@/components/shared/User/FAQ"
import Footer from "@/components/shared/User/Footer"
import HeroSection from "@/components/shared/User/Hero-Section"
import Navbar from "@/components/shared/User/Navbar"
import { useState } from "react"


export default function Page(){
    const [isDarkMode, setIsDarkMode] = useState(false)

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle("dark")
  }
  return(
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? "dark bg-gray-900" : "bg-gray-50"}`}>
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode}/>
      <HeroSection/>
      <FAQSection/>
      <Footer/>
    </div>
  )
}