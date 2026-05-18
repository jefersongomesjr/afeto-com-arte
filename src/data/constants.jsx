import React from 'react'

export const NAV_LINKS = [
  { label: 'Início', href: '#' },
  { label: 'Oficinas', href: '#cursos' },
  { label: 'Contato', href: '#contato' },
]

export const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.894 4.44-9.899 9.891-.001 2.016.521 3.358 1.584 5.202l-.999 3.646 3.914-.955zm11.387-5.464c-.3-.149-1.774-.875-2.048-.976-.275-.1-.475-.149-.675.149-.2.3-.775 1.002-.95 1.201-.175.201-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.492-1.775-1.665-2.075-.175-.3-.019-.462.131-.611.135-.134.3-.349.45-.524.15-.174.2-.3.3-.499.1-.2.05-.375-.025-.525-.075-.15-.675-1.623-.925-2.224-.244-.587-.491-.508-.675-.517-.175-.009-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.026-1.05 2.503s1.075 2.903 1.225 3.103c.15.2 2.115 3.227 5.125 4.529.715.311 1.275.496 1.71.634.717.228 1.368.196 1.884.119.575-.085 1.774-.725 2.024-1.424.25-.7.25-1.3.175-1.424-.075-.125-.275-.199-.575-.349z" />
      </svg>
    ),
  },
  {
    label: 'E-mail',
    href: 'mailto:contato@exemplo.com',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
      </svg>
    ),
  },
]

export const COURSES = [
  {
    id: 1,
    title: 'Mamãe & Bebê',
    description: 'Explore o sensorial e fortaleça o vínculo através do toque e da argila.',
    icon: 'favorite',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUBYVw5Bl-sGipZXLElKOPjUtZAVXmktcjM4ptVXX6sAw714MyZS5L2GKMcuz548Enq8OLvxwqUn9sUhYO8uPRgWSCwU8kKakRbM8_QwZSsybn_Qs_RaYv0Xm7DMr-cf8tEceBV-rEeLH7pHVcAm5RHN7iVC86FPbuBjeEdKuq2kvP78LQnUon6rzL2kkdBhNgVug4CsI56a2VTKMHPukTTX5vSTTDyLDyZMUDNmKd7WMyjoAqiauE2ZaClTNGs8eJnrgxlOaXiA',
  },
  {
    id: 2,
    title: 'Crianças',
    description: 'Onde a imaginação não tem limites e cada cor conta uma nova história.',
    icon: 'child_care',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQSYM435H5Fu8tWl40ZgcN2qxC2VXDzclwsMACA0Q0ARCAQ1WNZQIaEGSdvjDtBiu58XKpAFD0JuYNvRInWomEKYEd8J_mtnrsrYHYqecaLG4cbRPrDT4tYBVwXbsy7FD-PPBSt2wIKnuoiaCA1RA0pMZ0gvPalBcZ8hE8xHaWX7YZktVj3LznDQ7RtxbB5tIlla87ludrnkVBYO9qRB2ziYZ4T_lgTvjYb5ugKVtk8i1iZhVz6G4hDFS0LIckqq8gKpDupXivSA',
  },
  {
    id: 3,
    title: 'Adultos',
    description: 'Uma pausa consciente na rotina para expressar sua essência através da arte.',
    icon: 'person',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrXrI7C_k6hbbxsO41dHvKCABYKuDRwqwhixqbAV7uRblwj5itb69y1zTzmDFbr-FDbteP_wDuhZ8cb-FflUcdZewOVCq--lKGPwW6F6pVps0U1QW-BYyJ2K_2Gxq9OXBB0n20u5ihCJggo-NhQ7olJBtUT4GUf04tMlYPPARo09YTj1Doi6zR-3P1OWUfXl4rekj4x2puY0vWjeZ5pwM08-FYOlWUnMow2IYyC8I1xmHnq1eoZXFwxEnFT_ShMGOaK7FBYbrsLQ',
  },
]

export const FOOTER_LINKS = [
  { label: 'Termos de Uso', href: '#' },
  { label: 'Privacidade', href: '#' },
  { label: 'Oficinas', href: '#cursos' },
  { label: 'Contato', href: '#contato' },
]
