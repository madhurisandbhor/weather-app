const formatDate = (dateString: string): string => {
  const inputDate = new Date(dateString);
  const today = new Date();

  // Remove time for accurate day comparison
  today.setHours(0, 0, 0, 0);
  inputDate.setHours(0, 0, 0, 0);

  const diffInDays = Math.round(
    (inputDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffInDays === 0) return "Today";
  if (diffInDays === 1) return "Tomorrow";
  if (diffInDays > 1 && diffInDays < 7) {
    return inputDate.toLocaleDateString(undefined, { weekday: "long" });
  }

  // fallback: normal date formatting
  return inputDate.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default formatDate;
