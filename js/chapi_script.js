

document.querySelectorAll("#filters select").forEach(function(selectElement) {
    selectElement.addEventListener("change", function() {
        filterHotels();
    });
});

function filterHotels() {
    var roomType = document.getElementById("roomType").value;
    var priceRange = document.getElementById("priceRange").value;
    var location = document.getElementById("location").value;
    
    var hotels = document.querySelectorAll(".hotel");

    hotels.forEach(function(hotel) {
        // 各ホテルが選択された条件に合致するかを判定
        var matchesRoomType = (roomType === "all" || hotel.classList.contains(roomType));
        var matchesPriceRange = (priceRange === "all" || hotel.classList.contains(priceRange));
        var matchesLocation = (location === "all" || hotel.classList.contains(location));

        // 条件をすべて満たすホテルを表示、それ以外は非表示にする
        if (matchesRoomType && matchesPriceRange && matchesLocation) {
            hotel.style.display = "block";
        } else {
            hotel.style.display = "none";
        }
    });
}
