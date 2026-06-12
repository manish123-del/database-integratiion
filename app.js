require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models');
const userRouter = require('./routes/users');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/users', userRouter);

app.get('/', (req, res) => {
  res.json({ message: 'User API is running.' });
});

sequelize.authenticate()
  .then(() => {
    console.log('Database connection established successfully.');
    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Unable to connect to the database:', err);
    process.exit(1);
  });
