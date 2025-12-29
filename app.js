const express = require('express');
const path = require('path');
const nunjucks = require('nunjucks');

const app = express();
const PORT = 3000;

// 1️⃣ Serve static files (CSS, images, JS)
//app.use(express.static('public'));
app.use('/static', express.static(path.join(__dirname, 'static')));

// 2️⃣ Configure Nunjucks
nunjucks.configure('src/templates', {
    autoescape: true,
    express: app,
    watch: true
});

// 3️⃣ Define routes
app.get('/', (req, res) => res.render('index.njk'));
app.get('/about', (req, res) => res.render('about.njk'));
app.get('/contact', (req, res) => res.render('contact.njk'));

// 4️⃣ Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
