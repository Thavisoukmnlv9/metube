export function getSuccessResponse(
  page: number,
  limit: number,
  totalItems: number
): {
  success: boolean;
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
    totalItems: number;
  };
} {
  const totalPages = Math.ceil(totalItems / limit);

  return {
    success: true,
    pagination: {
      page,
      limit,
      totalPages,
      totalItems,
    },
  };
}
