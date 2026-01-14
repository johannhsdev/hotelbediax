type FormatOptions = {
  showYear?: boolean;
  onlyTime?: boolean;
};

const capitalizeFirstLetter = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const formatDateToMySQL = (date: Date, withTime: boolean = true): string => {
  const pad = (n: number) => (n < 10 ? '0' + n : n);

  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());

  if (!withTime) {
    return `${year}-${month}-${day}`;
  }

  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const formatDate = (
  dateInput: Date | string,
  options?: FormatOptions
): string => {
  const { showYear = false, onlyTime = false } = options || {};

  // ✅ Detectar si es string y solo tiene "yyyy-mm-dd"
  const isOnlyDateString = typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput);
  const date = isOnlyDateString
    ? new Date(dateInput + 'T00:00:00') // Evita desfases por zona horaria
    : new Date(dateInput);

  if (onlyTime) {
    const time = date.toLocaleTimeString('es-ES', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).replace('a. m.', 'AM').replace('p. m.', 'PM');
    return time;
  }

  const dateOptions: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    ...(showYear && { year: 'numeric' }),
  };

  const timeOptions: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  };

  const formattedParts = date.toLocaleDateString('es-ES', dateOptions).split(' ');
  const day = formattedParts[0];
  const month = capitalizeFirstLetter(formattedParts[1].replace('.', ''));

  const formattedDate = showYear && formattedParts[2]
    ? `${day} ${month} ${formattedParts[2]}`
    : `${day} ${month}`;

  if (isOnlyDateString) {
    return formattedDate; // 🛑 No agregues hora si la fecha no la tiene
  }

  const formattedTime = date.toLocaleTimeString('es-ES', timeOptions)
    .replace('a. m.', 'AM')
    .replace('p. m.', 'PM');

  return `${formattedDate} a las ${formattedTime}`;
};