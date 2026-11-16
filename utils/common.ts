export class CommonUtils {
  compareMonth(betchMonth: string, targetMonth: Date = new Date()) {
    const betch = new Date(betchMonth);

    if (Number.isNaN(betch.getTime())) {
      throw new Error(`Invalid batchMonth: ${betchMonth}`);
    }

    return (
      betch.getFullYear() * 12 +
      betch.getMonth() -
      (targetMonth.getFullYear() * 12 + targetMonth.getMonth())
    );
  }

  formatDate(date: Date): string {
    const day = date.getDate();

    const suffix =
      day >= 11 && day <= 13
        ? "th"
        : day % 10 === 1
          ? "st"
          : day % 10 === 2
            ? "nd"
            : day % 10 === 3
              ? "rd"
              : "th";

    const month = date.toLocaleString("en-US", {
      month: "long",
    });

    return `${month} ${day}${suffix}, ${date.getFullYear()}`;
  }

  toISODate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }
}
