import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import logo from "../../../assets//logo/Layer_1.png";
import light from "../../../assets/logo/Highlight_05.png";
import frame from "../../../assets/logo/Frame.png";
import conImg from "../../../assets/logo/Container.png";
import waltonpic from "../../../assets//logo/walton-seeklogo.png";
import comapic from "../../../assets/logo/Container+BackgroundColor.png";
import {
  Phone,
  ChevronDown,
  Menu,
  X,
  Users,
  Headphones,
  Star,
  MoveUp,
  Target,
} from "lucide-react";

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      style={{ background: "linear-gradient(to right, #edfafd, #fdf7f7)" }}
    >
      <nav className="py-4 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1">
            <img
              src={logo}
              alt="logo"
              className="w-[100px] sm:w-[120px] md:w-[150px] lg:w-[180px] h-auto"
            />
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm sm:text-base">
            <a href="#" className="text-[#0271E8E8] font-medium">
              Home
            </a>
            <a
              href="#"
              className="text-[#060606] hover:text-[#0271E8E8] transition-colors"
            >
              About
            </a>
            <div className="flex items-center gap-1 cursor-pointer text-[#060606] hover:text-[#0271E8E8] transition-colors">
              <span>Services</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a
              href="#"
              className="text-[#060606] hover:text-[#0271E8E8] transition-colors"
            >
              SEO Case study
            </a>
            <a
              href="#"
              className="text-[#060606] hover:text-[#0271E8E8] transition-colors"
            >
              Contact Us
            </a>
          </div>

          <Button className="hidden md:flex bg-[#0271E8E8] hover:bg-[#0052cc] text-white rounded-lg px-4 sm:px-5 py-2 gap-2 text-sm sm:text-base">
            <Phone className="w-4 h-4" />
            +8801404282727
          </Button>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-3 pb-4 text-sm">
            <a href="#" className="text-[#0271E8E8] font-medium px-2">
              Home
            </a>
            <a href="#" className="text-[#060606] px-2">
              About
            </a>
            <a href="#" className="text-[#060606] px-2">
              Services
            </a>
            <a href="#" className="text-[#060606] px-2">
              SEO Case study
            </a>
            <a href="#" className="text-[#060606] px-2">
              Contact Us
            </a>
            <Button className="bg-[#0271E8E8] hover:bg-[#0052cc] text-white rounded-full mx-2 gap-2 py-2">
              <Phone className="w-4 h-4" />
              +8801404282727
            </Button>
          </div>
        )}
      </nav>

      <div className="py-10 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[60px] font-bold text-[#060606] leading-tight">
                Digital{" "}
                <span className="relative inline-block">
                  Marketing
                  <img
                    src={light}
                    alt="light"
                    className="absolute -top-2 -right-6 w-5 sm:w-6 md:w-8 lg:w-10 pointer-events-none"
                  />
                </span>
                <br />
                <span className="block my-1 sm:my-2 md:my-3">Agency in</span>
                Bangladesh
              </h1>

              <p className="text-[#65758B] text-sm sm:text-base max-w-md sm:max-w-lg">
                Khan IT (led by SEO expert Md Faruk Khan) helps businesses get
                150% more leads and 2.5x higher conversions through integrated
                digital marketing and web design.
              </p>

              <div className="w-full">
                <Button className="bg-[#0271E8E8] hover:bg-[#0052cc] text-white rounded-lg px-4 sm:px-6 py-4 sm:py-6 text-sm sm:text-[18px] mt-4 sm:mt-6 w-full sm:w-auto text-center">
                  Book Your Free Consultation
                </Button>
              </div>
            </div>

            <div className="mt-6 lg:mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="flex flex-col gap-4 sm:gap-5">
                  <Card className="p-4 sm:p-5 bg-gradient-to-br from-[#F5E9FB] to-white rounded-2xl shadow-md border-0">
                    <div className="flex flex-col items-start gap-3">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#E8E4FF] rounded-xl flex items-center justify-center">
                        <img
                          src={frame}
                          alt=""
                          className="w-10 h-10 sm:w-12 sm:h-12"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-2xl sm:text-3xl font-bold text-[#060606]">
                            200%
                          </span>
                          <MoveUp className="text-green-600 font-bold text-lg sm:text-xl" />
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600 font-semibold">
                          More Conversions
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-400">
                          Than Industry Average
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="relative h-36 sm:h-40 overflow-hidden rounded-2xl border-0 shadow-md">
                    <div className="w-full h-full flex items-center justify-center overflow-hidden">
                      <img
                        src={conImg}
                        className="w-full h-full object-none"
                        alt="container"
                      />
                    </div>
                  </Card>
                </div>

                <div className="flex flex-col gap-4 sm:gap-5 mt-5">
                  <Card className="p-4 sm:p-5 bg-gradient-to-br from-[#C4DBF5] to-white rounded-2xl shadow-md border-0">
                    <p className="text-sm font-semibold text-[#060606] mb-2 sm:mb-3">
                      Our Track Record
                    </p>

                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-center gap-2 sm:gap-3 bg-[#f1f6fc] rounded-xl p-2 sm:p-2.5 shadow-sm">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Users className="w-3 sm:w-4 h-3 sm:h-4 text-[#0271E8E8]" />
                        </div>
                        <p className="text-xs sm:text-sm">
                          <strong>500+</strong> Clients
                        </p>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 bg-[#f1f6fc] rounded-xl p-2 sm:p-2.5 shadow-sm">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Target className="w-3 sm:w-4 h-3 sm:h-4 text-[#0271E8E8]" />
                        </div>
                        <p className="text-xs sm:text-sm">
                          <strong>98%</strong> Success
                        </p>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 bg-[#f1f6fc] rounded-xl p-2 sm:p-2.5 shadow-sm">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Headphones className="w-3 sm:w-4 h-3 sm:h-4 text-[#0271E8E8]" />
                        </div>
                        <p className="text-xs sm:text-sm">
                          <strong>24h</strong> Support
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="relative p-4 sm:p-5 bg-gradient-to-br from-[#FEEFDB] to-[#FCF2F2] rounded-2xl shadow-md border-0">
                    <img
                      src={comapic}
                      alt=""
                      className="absolute top-2 right-2 w-12 h-12 sm:w-15 sm:h-15 object-cover rounded-lg"
                    />

                    <div className="flex items-center gap-2 sm:gap-3 mb-2">
                      <img
                        src={waltonpic}
                        alt=""
                        className="w-14 h-10 sm:w-[62px] sm:h-[42px]"
                      />
                    </div>

                    <div className="flex gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    <p className="text-[10px] sm:text-xs text-[#060606] italic leading-snug">
                      “Their marketing strategies are simply outstanding”
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
