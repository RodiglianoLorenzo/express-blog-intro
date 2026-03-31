const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static images from public/images
app.use('/images', express.static(path.join(__dirname, '..', 'public', 'images')));

// In-memory posts array (at least 5 posts)
const posts = [
    { title: 'Prima Avventura', content: 'Contenuto del primo post.', image: '/images/1.jpg', tags: ['intro', 'avventura'] },
    { title: 'Secondo Giorno', content: 'Contenuto del secondo post.', image: '/images/2.jpg', tags: ['diario'] },
    { title: 'Terzo Appunto', content: 'Contenuto del terzo post.', image: '/images/3.jpg', tags: ['note', 'personale'] },
    { title: 'Quarto Capitolo', content: 'Contenuto del quarto post.', image: '/images/4.jpg', tags: ['tutorial'] },
    { title: 'Quinto Pensiero', content: 'Contenuto del quinto post.', image: '/images/5.jpg', tags: ['riflessioni'] }
];

// GET / -> plain text
app.get('/', (req, res) => {
    res.send('Server del mio blog');
});

// GET /bacheca -> JSON object with the list of posts
app.get('/bacheca', (req, res) => {
    res.json({ posts });
});

app.listen(PORT, () => {
    console.log(`Server del mio blog in ascolto sulla porta ${PORT}`);
});
