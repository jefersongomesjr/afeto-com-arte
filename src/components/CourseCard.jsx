export default function CourseCard({ title, description, icon, image }) {
  return (
    <div className="bg-surface-container-low rounded-xl p-md watercolor-shadow hover:translate-y-[-4px] transition-all duration-300 flex flex-col items-center text-center group">
      <div className="w-full aspect-video rounded-lg overflow-hidden mb-md">
        <img 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src={image} 
          alt={title}
        />
      </div>
      <span 
        className="material-symbols-outlined text-primary mb-sm text-[32px]" 
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        {icon}
      </span>
      <h3 className="font-headline-md text-headline-md text-primary mb-sm">{title}</h3>
      <p className="font-body-md text-body-md text-on-surface-variant mb-base px-sm">
        {description}
      </p>
    </div>
  )
}
