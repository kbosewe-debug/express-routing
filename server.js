const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

function checkWorkingHours(req, res, next) {
  const now = new Date();

  const kenyaTime = new Date(
    now.toLocaleString("en-US", {
      timeZone: "Africa/Nairobi",
    }),
  );

  const day = kenyaTime.getDay();
  const hour = kenyaTime.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.status(403).send(`
            <h1 class="closed-h1">Website Closed</h1>
            <p class="closed-p">Our website is only available Monday to Friday,
            from 9:00 AM to 5:00 PM.</p>
        `);
  }
}

// Apply middleware to all page routes
app.use(checkWorkingHours);

app.get("/", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/style.css">
      <nav>
          <a href="/">Home</a>
          <a href="/services">Our Services</a>
          <a href="/contact">Contact Us</a>
        </nav>
        <section>
        <div class="home-container">
        <h1 class="main-title">NO RISK | Music Label</h1>
        <p class="home-p">We are a premier music label dedicated to nurturing talent and creating exceptional music.
        We have many talented artists under our wing.
        Our label offers artists the best environment to be creative and partner with other world class musicians.</p>
        </div>
        <img src="https://i.pinimg.com/1200x/3f/45/28/3f4528c97e039dec77ea25ce0d63ceaf.jpg" alt="poster" class="home-image">
        </section>

        
    `);
});

app.get("/services", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/style.css">
      <nav>
          <a href="/">Home</a>
          <a href="/services">Our Services</a>
          <a href="/contact">Contact Us</a>
        </nav>
        <section>
        <div class="home-container">
        <h1>Our Services</h1>
        <h2> What we offer</h2>
        <p>We offer a wide range of services to our artists, including:</p>
        <ul>
            <li>Music production and recording</li>
            <li>Marketing and promotion</li>
            <li>Distribution and licensing</li>
        </ul>
        </div>
        <img src="https://i.pinimg.com/1200x/3f/45/28/3f4528c97e039dec77ea25ce0d63ceaf.jpg" alt="poster" class="home-image">
        </section>
      
    `);
});

app.get("/contact", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/style.css">
        <nav>
          <a href="/">Home</a>
          <a href="/services">Our Services</a>
          <a href="/contact">Contact Us</a>
        </nav>
        <section>
        <div class="home-container">
        <h1>Contact Us</h1>
        <p>If you have any questions or inquiries, please feel free to reach out to us:</p>
        <p>Email: info@example.com</p>
        <p>Phone: +254 700 000 000</p>
        </div>
        <img src="https://i.pinimg.com/1200x/3f/45/28/3f4528c97e039dec77ea25ce0d63ceaf.jpg" alt="poster" class="home-image">
        </section>
    `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
