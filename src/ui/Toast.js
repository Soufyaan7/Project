export class Toast {
  static show(msg, type = "info") {
    const div = document.createElement("div");
    div.className = `toast ${type}`;
    div.textContent = msg;
    document.body.append(div);
    setTimeout(() => div.remove(), 2500);
  }
  static success(msg) { this.show(msg, "success"); }
  static error(msg) { this.show(msg, "error"); }
}
