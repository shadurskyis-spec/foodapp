async function renderMenu() {
  const menu = await getMenu();
  const day = document.getElementById("day").value;

  const box = document.getElementById("menu");

  if (!menu || !menu[day]) {
    box.innerHTML = "<p>No menu yet</p>";
    return;
  }

  const m = menu[day];

  box.innerHTML = `
    <div class="card">
      <h3>Option 1</h3>
      ${m.o1.b}<br>${m.o1.l}<br>${m.o1.s}
    </div>

    <div class="card">
      <h3>Option 2</h3>
      ${m.o2.b}<br>${m.o2.l}<br>${m.o2.s}
    </div>
  `;
  async function saveOrder() {
  const user = currentUser();
  const day = document.getElementById("day").value;
  const option = document.getElementById("option").value;

  await fetch("http://localhost:3000/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user, day, option })
  });

  alert("Order saved!");
}
}