import { Card } from "@/components/ui/card";
import img from "../../../assets/logo/Group.png";
import img1 from "../../../assets/logo/Group (1).png";
import img2 from "../../../assets/logo/Group (2).png";
import img3 from "../../../assets/logo/Group (3).png";
import img4 from "../../../assets/logo/Group (4).png";
import img5 from "../../../assets/logo/Group (5).png";
import img6 from "../../../assets/logo/Group (6).png";
import img7 from "../../../assets/logo/Group (7).png";

const services = [
  {
    img: img,
    title: "SEO Service",
    description:
      "Improve Google rankings and gain consistent, long-term traffic.",
    color: "bg-blue-100",
  },
  {
    img: img1,
    title: "Web Design",
    description: "Create websites that convert visitors into customers.",
    color: "bg-pink-100",
  },
  {
    img: img2,
    title: "Facebook Ads",
    description:
      "Connect with your target audience on their preferred platforms.",
    color: "bg-blue-100",
  },
  {
    img: img3,
    title: "Google Ads",
    description: "Reach customers actively searching for your services.",
    color: "bg-yellow-100",
  },
  {
    img: img4,
    title: "Content Writing",
    description:
      "Build trust and improve Google rankings with compelling content.",
    color: "bg-cyan-100",
  },
  {
    img: img5,
    title: "Branding",
    description: "Differentiate your business and build customer loyalty.",
    color: "bg-pink-100",
  },
  {
    img: img6,
    title: "UI/UX Design",
    description: "Design user experiences that increase Conversions.",
    color: "bg-purple-100",
  },
  {
    img: img7,
    title: "Graphic Design",
    description:
      "Develop professional visuals to enhance trust and credibility.",
    color: "bg-orange-100",
  },
];

export default function MarketingServices() {
  return (
    <section className="py-16 lg:py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-[#F0F7FF] text-[#0271E8E8] text-[14px] font-medium rounded-full mb-4">
            Our Services
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1a1a2e] mb-4">
            Full-stack Digital Marketing Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We manage your complete digital presence so you can focus on your
            core business.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            return (
              <Card
                key={index}
                className="p-6 bg-white border border-gray-100 rounded-2xl hover:shadow-lg hover:border-[#0271E8E8] hover:bg-[#F0F7FF] transition-shadow cursor-pointer group"
              >
                <div className="mb-4">
                  <img
                    src={service.img}
                    alt=""
                    className="w-[45px] h-[45px] object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-[#1a1a2e] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
