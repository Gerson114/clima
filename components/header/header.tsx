import { CloudSun, Home, Info, Mail } from "lucide-react";
import SearchBar from "../search/SearchBar";

export default function Header() {
    return (
        <header className="flex mt-8 md:mt-[50px] px-4 md:px-10 lg:px-[100px] justify-center relative z-[99]">
            <div className="max-w-[1400px] bg-white/10 backdrop-blur-md w-full px-4 md:px-[30px] p-[15px] rounded-[16px] md:rounded-[24px] border border-white/20">
                <div className="flex justify-between items-center text-white gap-4 md:gap-6">
                    {/* Logo */}
                    <div className="flex items-center gap-2 md:gap-3 font-bold text-xl md:text-2xl shrink-0">
                        <div className="bg-blue-500/20 p-1.5 md:p-2 rounded-lg border border-blue-400/30">
                            <CloudSun className="text-blue-400 w-5 h-5 md:w-7 md:h-7" />
                        </div>
                        <span className="hidden sm:block">SkyCast</span>
                    </div>

                    {/* Search Bar */}
                    <div className="flex-1 flex justify-center max-w-lg">
                        <SearchBar />
                    </div>

                    {/* Nav - Hidden on very small screens for better UX */}
                    <nav className="shrink-0 hidden md:block">
                        <ul className="flex gap-4 lg:gap-8 items-center">
                            <li>
                                <a href="#" className="flex items-center gap-2 hover:text-blue-400 transition-all duration-300">
                                    <Home size={18} />
                                    <span className="hidden lg:inline">Home</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-2 hover:text-blue-400 transition-all duration-300">
                                    <Info size={18} />
                                    <span className="hidden lg:inline">About</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-2 hover:text-blue-400 transition-all duration-300">
                                    <Mail size={18} />
                                    <span className="hidden lg:inline">Contact</span>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
}