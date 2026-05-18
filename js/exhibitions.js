const cardContainer = document.getElementById("results-cardContainer");

async function showExhibitions() {

  const url = "https://api.artic.edu/api/v1/exhibitions?limit=12&fields=id,title,aic_start_at,short_description,status";

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      },
    });

    const data = await response.json();

    cardContainer.innerHTML = "";

    if (data.data.length === 0) {
        cardContainer.innerHTML = "<p>No exhibitions found.</p>";
      return;
    }

    //innerHTML is not recommended for security reasons.//
    //It's safe in this context since user input isn't directly rendered onto the page.//
    data.data.forEach((exhibition) => {
      cardContainer.innerHTML += `
        <div class="card">
          <div class="card-body">
            <p class="card-title">${exhibition.title}</p>
            <hr>
            <p class="card-artist">${exhibition.short_description || "No description available"}</p>
            <p class="card-date">${exhibition.aic_start_at || "No date available"}</p>
            <p class="card-status">${exhibition.status || "No status available"}</p>

          </div>
        </div>
      `;
    });

  } catch (error) {

    console.error("Error getting exhibitions:", error);

    cardContainer.innerHTML =
      "<p>Error loading exhibitions.</p>";
  }
}

showExhibitions();
