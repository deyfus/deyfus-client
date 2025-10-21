import React from "react"

interface Feature {
  icon: React.ReactNode
  title: string
  desc: string
}

interface Stat {
  value: string
  label: string
}

interface AuthPanelProps {
  icon?: React.ReactNode
  title: string
  subtitle: string
  features: Feature[]
  stats: Stat[]
  footer: React.ReactNode
}

export function AuthPanel({ icon, title, subtitle, features, stats, footer }: AuthPanelProps) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#213443] rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-[#FFD700]">
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-[#213443] mb-3">{title}</h3>
          <p className="text-[#3E607B] text-sm leading-relaxed">{subtitle}</p>
        </div>
        <div className="space-y-3 mb-6">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
              <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-lg border border-[#FFD700]">
                {feature.icon}
              </div>
              <div className="flex-1">
                <div className="text-[#213443] font-semibold text-sm">{feature.title}</div>
                <div className="text-[#3E607B] text-xs">{feature.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-[#213443] rounded-xl p-3 text-center border border-[#FFD700]">
              <div className="text-white font-bold text-lg mb-1">{stat.value}</div>
              <div className="text-[#FFD700] text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="text-center mt-6 pt-4 border-t border-[#FFD700]">
          {footer}
        </div>
      </div>
    </div>
  )
}