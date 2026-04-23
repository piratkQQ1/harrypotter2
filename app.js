const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'images')));

const characters = require('./charactes.json');

// GET-маршрут для получения всех персонажей или фильтрации по дому
app.get('/api/characters', (req, res) => {
  const { house, search } = req.query;

  let filteredCharacters = characters;


  if (house) {
    filteredCharacters = filteredCharacters.filter(char =>
      char.house.toLowerCase().includes(house.toLowerCase())
    );
  }

  if (search && search.trim() !== '') {
    const searchTerm = search.toLowerCase().trim();

    filteredCharacters = filteredCharacters.filter(char =>
      Object.values(char)
        .filter(value => typeof value === 'string') // Берём только строковые поля
        .some(value => value.toLowerCase().includes(searchTerm))
    );
  }

  res.json(filteredCharacters);
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
