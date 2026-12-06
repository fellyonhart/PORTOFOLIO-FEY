export type Service = {
  title: string
  description: string
  goodFor: string
  icon: string
}

export const services: Service[] = [
  {
    title: 'Landing Page & Company Profile',
    description:
      'A fast, mobile-first website that explains what you do and makes it easy for customers to contact you.',
    goodFor: 'Small shops, cafés, and local services',
    icon: 'fa-solid fa-store',
  },
  {
    title: 'Interactive & Personal Sites',
    description:
      'Digital invitations, portfolios, and story-driven pages with smooth animation, like my birthday-letter and shared-story projects.',
    goodFor: 'Events, personal brands, and gifts',
    icon: 'fa-solid fa-wand-magic-sparkles',
  },
  {
    title: 'Custom Web Apps & Tools',
    description:
      'Trackers, planners, and small business tools built with React and Next.js, such as KopiPlan (coffee costing) and duit.io (expense tracking).',
    goodFor: 'Owners who want to replace spreadsheets',
    icon: 'fa-solid fa-chart-line',
  },
]
