const searchBtn = document.getElementById("search-btn");
searchBtn.addEventListener("click", search);

async function search() {
  const query = document.getElementById("search-input").value;
  const url = `https://api.artic.edu/api/v1/artworks/search?q=${query}&limit=10&fields=id,title,artist_display,date_display,image_id`;

  try{
    const response = await fetch(url,{
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
    });

    const data = await response.json();

    const cardContainer = document.getElementById("results-cardContainer");
    cardContainer.innerHTML = "";


    if (query === "") {
      cardContainer.innerHTML = "Uh oh..there's nothing here. Please enter something in the search bar.";
      return;
    }


    if (data.data.length === 0) {
      cardContainer.innerHTML = "Sorry, No results found. Try again.";
      return;
    }

    data.data.forEach((artwork) => {
      const artImage = `https://www.artic.edu/iiif/2/${artwork.image_id}/full/400,/0/default.jpg`;


    //innerHTML is not recommended for security reasons. However, using it here to keep it simple//
    //It's safe in this context since user input isn't directly rendered onto the page.//

      cardContainer.innerHTML += `
        <div class="card">
          <img src="${artImage || "No Image Available"}"/>
          <div class="card-body">
            <p class="card-title">${artwork.title}</p>
            <p class="card-artist">${artwork.artist_display}</p>
            <p class="card-date">${artwork.date_display}</p>
          </div>
        </div>
      `;
    });
  

  } catch (error) {
    console.error("Error getting information:", error);
  }
}