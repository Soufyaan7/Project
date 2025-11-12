import { ValidationError } from "../utils/errors.js";

export class User {
  #id; #name; #email; #age;

  constructor({ id, name, email, age }) {
    this.#id = id;
    this.#name = name;
    this.#email = email;
    this.#age = age;
    this.validate();
  }

  validate() {
    if (!this.#name || this.#name.length < 2) throw new ValidationError("Invalid name");
    if (!this.#email.includes("@") || !this.#email.includes(".")) throw new ValidationError("Invalid email");
    if (this.#age < 1 || this.#age > 120) throw new ValidationError("Invalid age");
    if (this.#id <= 0) throw new ValidationError("Invalid ID");
  }

  update(data) {
    Object.assign(this, { ...this, ...data });
    this.validate();
  }

  toJSON() { return { id: this.#id, name: this.#name, email: this.#email, age: this.#age }; }

  get id() { return this.#id; }
  get name() { return this.#name; }
  get email() { return this.#email; }
  get age() { return this.#age; }
}
