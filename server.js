const express = require('express');
const app = express();

const employers = [
        {
        "id": 1,
        "name": "Elnur",
        "surname": "Huseynov",
        "age": 25
        },
        {
        "id": 2,
        "name": "Asim",
        "surname": "Aliyev",
        "age": 28
        },
        {
        "id": 3,
        "name": "Sahib",
        "surname": "Melikov",
        "age": 30
        }
    ]

app.get('/', (req, res) => {
  res.send(employers);
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});