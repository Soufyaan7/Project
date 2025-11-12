import { Toast } from "./Toast.js";

export class UIManager {
  constructor(manager) {
    this.manager = manager;
    this.tableBody = document.querySelector("#users-table tbody");
    this.form = document.querySelector("#user-form");
  }

  render() {
    this.tableBody.innerHTML = "";
    for (const u of this.manager.getAll()) {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.age}</td>
        <td>
          <button data-id="${u.id}" class="edit">Edit</button>
          <button data-id="${u.id}" class="del">Delete</button>
        </td>`;
      this.tableBody.append(row);
    }
  }

  bindEvents() {
    this.form.onsubmit = e => {
      e.preventDefault();
      const id = parseInt(this.form.querySelector("#user-id").value);
      const name = this.form.querySelector("#name").value.trim();
      const email = this.form.querySelector("#email").value.trim();
      const age = parseInt(this.form.querySelector("#age").value);

      try {
        if (id) this.manager.updateUser(id, { name, email, age });
        else this.manager.addUser({ name, email, age });
        Toast.success("Saved successfully");
        this.clearForm();
        this.render();
      } catch (err) { Toast.error(err.message); }
    };

    this.tableBody.onclick = e => {
      const id = parseInt(e.target.dataset.id);
      if (e.target.classList.contains("edit")) this.fillForm(this.manager.getUser(id));
      if (e.target.classList.contains("del")) { this.manager.deleteUser(id); this.render(); }
    };
  }

  fillForm(user) {
    this.form.querySelector("#user-id").value = user.id;
    this.form.querySelector("#name").value = user.name;
    this.form.querySelector("#email").value = user.email;
    this.form.querySelector("#age").value = user.age;
  }

  clearForm() { this.form.reset(); this.form.querySelector("#user-id").value = ""; }
}
