import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, MapPin } from "lucide-react"
import Image from "next/image"

export default function HeroSection() {
    return (
        <section className="relative w-full py-12 md:py-24 lg:py-32 overflow-hidden bg-white ">
            <div className="container relative z-10 flex flex-col items-center justify-center space-y-6 text-center px-4 md:px-6">
                <h1 className="text-7xl font-bold tracking-tighter sm:text-7xl md:text-6xl lg:text-8xl">
                    Discover Insights.
                </h1>
                <p className="max-w-[700px] text-muted-foreground md:text-xl">
                    Explore articles, trends, and ideas across all industries.
                </p>
                <div className="w-full max-w-2xl border rounded-full px-3 py-2 bg-white flex items-center space-x-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Search for articles, topics, industries..."
                            className="w-full pl-10 pr-4 py-6 border-hidden bg-none shadow-none"
                        />
                    </div>
                    <Button type="submit" className="rounded-full cursor-pointer px-6 py-2">
                        Search
                    </Button>
                </div>
                <div className="flex flex-wrap bg-white justify-center gap-3 pt-4">
                    <Button variant="outline" className="rounded-full px-4 py-2 text-sm flex items-center gap-1 bg-transparent">
                        <MapPin className="h-4 w-4" />
                        Technology
                    </Button>
                    <Button variant="outline" className="rounded-full px-4 py-2 text-sm flex items-center gap-1 bg-transparent">
                        <MapPin className="h-4 w-4" />
                        Health
                    </Button>
                    <Button variant="outline" className="rounded-full px-4 py-2 text-sm flex items-center gap-1 bg-transparent">
                        <MapPin className="h-4 w-4" />
                        Finance
                    </Button>
                    <Button variant="outline" className="rounded-full px-4 py-2 text-sm flex items-center gap-1 bg-transparent">
                        <MapPin className="h-4 w-4" />
                        Lifestyle
                    </Button>
                    <Button variant="outline" className="rounded-full px-4 py-2 text-sm flex items-center gap-1 bg-transparent">
                        <MapPin className="h-4 w-4" />
                        Science
                    </Button>
                </div>
            </div>

            <div className="opacity-50">
                {/* Floating Images */}
                <div className="absolute top-1/4 left-0 -translate-x-1/2 -rotate-6 hidden lg:block">
                    <Image
                        src="/Assets/Art_Work.jpg"
                        width={150}
                        height={150}
                        alt="Art_Work"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute top-1/6 left-[15%] -translate-x-1/2 rotate-12 hidden lg:block">
                    <Image
                        src="/Assets/AI_Tech.jpg"
                        width={150}
                        height={150}
                        alt="AI_Tech"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute top-1/2 left-[5%] -translate-x-1/2 -rotate-3 hidden lg:block">
                    <Image
                        src="/Assets/Agriculture_&_Forestry.jpg"
                        width={150}
                        height={150}
                        alt="Desert dunes"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute bottom-1/12 left-[12%] -translate-x-1/2 rotate-6 hidden lg:block">
                    <Image
                        src="/Assets/Oil&Gas.jpg"
                        width={150}
                        height={150}
                        alt="Mountain view"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute top-1/2 left-1/4 -translate-x-1/2 translate-y-1/2 rotate-3 hidden lg:block">
                    <Image
                        src="/Assets/Trucking_&_Ground_Delivery.jpg"
                        width={150}
                        height={150}
                        alt="Trucking_&_Ground_Delivery"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute top-1/12 right-10 translate-x-1/2 rotate-12 hidden lg:block">
                    <Image
                        src="/Assets/Eduction_EdTech.jpg"
                        width={150}
                        height={150}
                        alt="Colorful gradient"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute top-1/2 right-[5%] translate-x-1/2 -rotate-6 hidden lg:block">
                    <Image
                        src="/Assets/Healthcare Providers Services.jpg"
                        width={150}
                        height={150}
                        alt="Tropical beach"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute bottom-1/12 right-[10%] translate-x-1/2 rotate-3 hidden lg:block">
                    <Image
                        src="/Assets/Software&Sass.jpg"
                        width={150}
                        height={150}
                        alt="Forest path"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 -rotate-9 hidden lg:block">
                    <Image
                        src="/Assets/CyberSecurity.jpg"
                        width={110}
                        height={110}
                        alt="Minimalist design"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute  left-1/3 -translate-x-1/2 -rotate-3 hidden lg:block">
                    <Image
                        src="/Assets/Semiconductor Industry.jpg"
                        width={150}
                        height={150}
                        alt="Tech background"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
                <div className="absolute top-1/4 right-1/5 translate-x-1/2 rotate-6 hidden lg:block">
                    <Image
                        src="/Assets/E-commerce.jpg"
                        width={130}
                        height={130}
                        alt="Nature landscape"
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
            </div>
        </section>
    )
}
