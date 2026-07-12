async function loadCoffees() {

  const response = await fetch("/api/coffees");
  const coffees = await response.json();

  const container =
    document.getElementById("coffeeContainer");

  container.innerHTML = "";

  coffees.forEach((coffee) => {

    const avg =
      coffee.ratingCount === 0
        ? 0
        : (
            coffee.totalRating /
            coffee.ratingCount
          ).toFixed(1);

    container.innerHTML += `
      <div class="card">

        <h2>☕ ${coffee.name}</h2>

        <div class="avg">
          Average Rating: ⭐ ${avg}
        </div>

        <div class="rating">
          Ratings Given:
          ${coffee.ratingCount}
        </div>

        <div class="stars">
          <span onclick="rateCoffee(${coffee.id},1)">⭐</span>
          <span onclick="rateCoffee(${coffee.id},2)">⭐</span>
          <span onclick="rateCoffee(${coffee.id},3)">⭐</span>
          <span onclick="rateCoffee(${coffee.id},4)">⭐</span>
          <span onclick="rateCoffee(${coffee.id},5)">⭐</span>
        </div>

      </div>
    `;
  });
}

async function rateCoffee(id, rating) {

  await fetch(`/api/rate/${id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ rating })
  });

  loadCoffees();
}

loadCoffees();