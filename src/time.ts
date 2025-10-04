export class DateInstance {
  public static diff(left: DateInstance, right: DateInstance) {
    return new TimeSpan((left.value as any) - (right.value as any));
  }
  public static now() {
    return new DateInstance();
  }

  private readonly value: Date;

  constructor() {
    this.value = new Date();
  }
}

export class TimeSpan {
  /** Number of elapsed milliseconds */
  private readonly value: number;
  private readonly isNegative: boolean;

  constructor(value: number) {
    this.isNegative = value < 0;
    this.value = Math.abs(value);
  }

  components() {
    const milliseconds = Math.floor(this.value % 1000);
    const seconds = Math.floor((this.value / 1000) % 60);
    const minutes = Math.floor((this.value / (1000 * 60)) % 60);
    const hours = Math.floor(this.value / (1000 * 60 * 60));

    return {
      milliseconds,
      seconds,
      minutes,
      hours
    };
  }

  toString() {
    const { milliseconds, seconds, minutes } = this.components();

    const parts = [
      this.isNegative ? "-" : "",
      String(minutes).padStart(2, "0"),
      ":",
      String(seconds).padStart(2, "0"),
      ".",
      String(milliseconds).padStart(3, "0")
    ]

    return `${parts.join("")}`;
  }
}
