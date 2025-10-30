import express from "express";

const app = express();

// Enable static file serving
app.use(express.static("public"));

// Allow the app to parse form data(req.body)
app.use(express.urlencoded({ extended: true }));

// Create an array to store orders
const orders = [];

const PORT = 3000;

app.get("/", (req, res) => {
	res.sendFile(`${import.meta.dirname}/views/home.html`);
});

app.get("/booking-confirmation", (req, res) => {
	res.sendFile(`${import.meta.dirname}/views/booking-confirmation.html`);
});

app.post("/submit-booking", (req, res) => {
	console.log(req.body);
	const booking = {
		destination: req.body.destination,
		departureDate: req.body.departureDate,
		travelers: req.body.travelers,
		timestamp: new Date().toISOString(),
	};

	console.log(booking);
	res.redirect("/booking-confirmation");
});

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});
