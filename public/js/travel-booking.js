const today = new Date().toISOString().split("T")[0];
document.getElementById("departure-date").value = today;

function requireDestination() {
	const destination = document.getElementById("destination-select");
	const errorMessage = document.getElementById("destination-error");

	if (destination.value === "") {
		errorMessage.textContent = "Please select a destination";
		errorMessage.style.display = "block";
		return false;
	} else {
		errorMessage.style.display = "none";
		return true;
	}
}

function requireAtLeastOneTraveler() {
	const numberOfTravelers = document.getElementById("travelers-input");
	const errorMessage = document.getElementById("travelers-error");

	if (Number(numberOfTravelers.value) < 1) {
		errorMessage.textContent = "Please select at least one traveler";
		errorMessage.style.display = "block";
		return false;
	} else {
		errorMessage.style.display = "none";
		return true;
	}
}

// Prevent form submission if check fails
document
	.querySelector(".booking-form")
	.addEventListener("submit", function (e) {
		const destinationValid = requireDestination();
		const travelersValid = requireAtLeastOneTraveler();

		if (!destinationValid || !travelersValid) {
			console.log("Form submission prevented!");
			e.preventDefault();
		}
	});
