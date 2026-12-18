const businessTimeZone = 'America/Sao_Paulo';

function dateTextInBusinessTimeZone(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: businessTimeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${values.year}-${values.month}-${values.day}`;
}

function addDays(dateText, amount) {
  const date = new Date(`${dateText}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

function weekDay(dateText) {
  return new Date(`${dateText}T12:00:00Z`).getUTCDay();
}

function nextBusinessDay(dateText) {
  let candidate = addDays(dateText, 1);

  while (weekDay(candidate) === 0 || weekDay(candidate) === 6) {
    candidate = addDays(candidate, 1);
  }

  return candidate;
}

function previousBusinessDay(dateText) {
  let candidate = addDays(dateText, -1);

  while (weekDay(candidate) === 0 || weekDay(candidate) === 6) {
    candidate = addDays(candidate, -1);
  }

  return candidate;
}

function businessDayAnchor(dateText) {
  const day = weekDay(dateText);

  if (day === 6) {
    return addDays(dateText, 2);
  }

  if (day === 0) {
    return addDays(dateText, 1);
  }

  return dateText;
}

export function appointmentBusinessDayAgenda(now = new Date()) {
  const current = businessDayAnchor(dateTextInBusinessTimeZone(now));

  return [
    { key: 'previous', date: previousBusinessDay(current) },
    { key: 'current', date: current },
    { key: 'next', date: nextBusinessDay(current) },
  ];
}
