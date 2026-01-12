import {
  User,
  Settings,
  DollarSign,
  TrendingUp,
  Brain,
  Layers,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: User,
      title: "Expert-Led by a Proven SEO Specialist",
      description:
        "Khan IT is founded and led by Md Faruk Khan, a certified SEO expert with over 10 years of experience and more than 8,000 trained professionals.",
    },
    {
      icon: Settings,
      title: "Specialized in What Works",
      description:
        "We specialize in digital marketing and web design. This focus enables faster delivery, higher quality, and stronger ROI.",
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      description:
        "You will always know exactly what you are paying for, with clear pricing, no hidden fees, and flexible packages.",
    },
    {
      icon: TrendingUp,
      title: "Proven, Measurable Results",
      description:
        "Our clients experience an average 150% increase in inquiries and a higher conversion rate with a 4.8/5 satisfaction rating.",
    },
    {
      icon: Brain,
      title: "AI-First, Data-Driven Approach",
      description:
        "We utilize AI and real-world data to inform marketing decisions. Every campaign is meticulously designed.",
    },
    {
      icon: Layers,
      title: "Full-Stack Digital Marketing",
      description:
        "Our SEO, advertising, content, design, and branding services work together as a cohesive system.",
    },
  ];

  return (
    <section className="bg-[#0a1628] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-600/20 text-blue-400 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why 100+ Businesses Choose Khan IT
          </h2>
          <p className="text-gray-400 mx-auto">
            You have options. So why do so many businesses in Bangladesh choose
            Khan IT? <br /> Simple — we deliver real results, not buzzwords.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-[#0f1f35] border border-[#1a2d4a] rounded-xl p-6 hover:border-blue-500/50 transition-colors"
            >
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-[#0271E8] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
