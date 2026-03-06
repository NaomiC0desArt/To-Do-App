import {
  parse,
  isToday,
  isFuture,
  isPast,
  formatDistanceToNow,
  format,
  isWithinInterval,
  addDays,
  startOfDay,
  endOfDay,
} from "date-fns";
import { enUS } from "date-fns/locale";

function getDueDateTime(todo) {
  const timeStr = todo.dueTime || "23:59";
  return parse(`${todo.dueDate} ${timeStr}`, "yyyy-MM-dd HH:mm", new Date());
}

function isDueToday(todo) {
  const due = getDueDateTime(todo);
  return isToday(due);
}

function isUpcoming(todo) {
  const due = getDueDateTime(todo);

  return isFuture(due) && !isToday(due);
}

function isDueWithinDays(todo, days = 7) {
  const due = getDueDateTime(todo);
  const now = new Date();
  return isWithinInterval(due, {
    start: startOfDay(addDays(now, 1)),
    end: endOfDay(addDays(now, days)),
  });
}

function isOverdue(todo) {
  if (todo.isComplete) return false;
  const due = getDueDateTime(todo);
  return isPast(due) && !isToday(due);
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
    locale: enUS,
  });
}

export {
  getDueDateTime,
  isDueToday,
  isUpcoming,
  isDueWithinDays,
  isOverdue,
  getDueLabel,
  formatDueDateTime,
};
