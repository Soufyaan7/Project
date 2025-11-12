import { User } from "./User.js";
import { storage } from "../services/storage.js";
import { NotFoundError } from "../utils/errors.js";

export class UserManager {
  #users = [];
  #nextId = 1;
  #key = "users-v1";

  constructor() { this.#load(); }

  #load() {
    const data = storage.get(this.#key);
    if (data) {
      this.#users = data.map(u => new User(u));
      this.#nextId = Math.max(...this.#users.map(u => u.id)) + 1;
    }
  }

  #save() { storage.set(this.#key, this.#users.map(u => u.toJSON())); }

  getAll() { return [...this.#users]; }

  addUser(data) {
    const user = new User({ id: this.#nextId++, ...data });
    this.#users.push(user);
    this.#save();
    return user;
  }

  getUser(id) {
    const user = this.#users.find(u => u.id === id);
    if (!user) throw new NotFoundError("User not found");
    return user;
  }

  updateUser(id, data) {
    const user = this.getUser(id);
    user.update(data);
    this.#save();
  }

  deleteUser(id) {
    this.#users = this.#users.filter(u => u.id !== id);
    this.#save();
  }
}
