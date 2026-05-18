import { COURSES } from '../data/constants'
import CourseCard from './CourseCard'

export default function CoursesSection() {
  return (
    <section id="cursos" className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop py-xl">
      <div className="text-center mb-xl">
        <h2 className="font-headline-lg text-headline-lg text-tertiary mb-sm">
          Nossas Oficinas Criativas
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Momentos pensados para cada fase da vida e do sentir.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {COURSES.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </section>
  )
}
