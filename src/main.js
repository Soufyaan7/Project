import { api } from "./services/api.js";
import { storage } from "./services/storage.js";
import { UserManager } from "./models/UserManager.js";
import { UIManager } from "./ui/UIManager.js";

const manager = new UserManager();

if (!storage.get("users-v1")) {
  const data = await api.get("../data.json");
  data.users.forEach(u => manager.addUser(u));
}

const ui = new UIManager(manager);
ui.render();
ui.bindEvents();
