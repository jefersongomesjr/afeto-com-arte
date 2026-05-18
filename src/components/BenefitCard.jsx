export default function BenefitCard({ icon, label }) {
  return (
    <div className="bg-white p-8 rounded-xl text-center space-y-6 soft-shadow flex flex-col items-center">
      <div className="w-16 h-16 bg-primary-container/10 rounded-full flex items-center justify-center">
        <span className="material-symbols-outlined text-primary text-3xl">
          {icon}
        </span>
      </div>
      <h3 className="font-display font-bold text-lg leading-tight text-balance">
        {label}
      </h3>
    </div>
  )
}
