import {
  parse,
  isToday,
  isFuture,
  formatDistanceToNow,
  format,
} from "date-fns";
import { es, enUS } from "date-fns/locale";

function getDueDateTime(todo) {
  return parse(
    `${todo.dueDate} ${todo.dueTime}`,
    "yyyy-MM-dd HH:mm",
    new Date()
  );
}

function isDueToday(todo) {
  const due = getDueDateTime(todo);
  return isToday(due);
}

function isUpcoming(todo) {
  const due = getDueDateTime(todo);

  return isFuture(due) && !isToday(due);
}

function getDueLabel(todo) {
  const due = getDueDateTime(todo);

  return formatDistanceToNow(due, {
    addSuffix: true,
    locale: enUS,
  });
}

function formatDueDateTime(todo) {
  const due = getDueDateTime(todo);

  return format(due, "dd MMM yyyy · hh:mm a", {
    locale: es,
  });
}

export {
  getDueDateTime,
  isDueToday,
  isUpcoming,
  getDueLabel,
  formatDueDateTime,
};
