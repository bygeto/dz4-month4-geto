const request = new XMLHttpRequest();

request.open("GET", "data/characters.json");

request.send();

request.onload = function () {
  if (request.status === 200) {
    const data = JSON.parse(request.response);
    const container = document.getElementById("characters");

    data.forEach((character) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
      <img src="${character.photo}">
      <div class="card-content">
        <h3>${character.name}</h3>
        <p>Age: ${character.age}</p>
      </div>
      `;

      container.append(card);
    });
  }
};

const request2 = new XMLHttpRequest();

request2.open("GET", "data/info.json");

request2.send();

request2.onload = function () {
  if (request2.status === 200) {
    const data = JSON.parse(request2.response);
    console.log(data);
  }
};
