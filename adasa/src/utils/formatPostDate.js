export const shortArabicDateOptions = {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
}

export const longArabicDateOptions = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}

export function formatPostDate(dateValue, options = shortArabicDateOptions) {
  const parsedDate = new Date(dateValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return dateValue
  }

  return new Intl.DateTimeFormat('ar-EG', options).format(parsedDate)
}
