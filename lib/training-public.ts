// Explicit allowlist: internal links, group invitations, and email templates are admin-only.
export const publicTrainingSelect = {
  id: true, title: true, location: true,
  description: true, benefits: true, contactPerson: true,
  programs: { orderBy: { number: "asc" as const }, select: {
    regisStartDate: true, regisEndDate: true, number: true, title: true, price: true, startDate: true, endDate: true,
  } },
} as const;
