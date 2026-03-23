const app = require('./src/app');
require('dotenv').config();
const connectDb = require('./src/config/database');
const PORT = process.env.PORT || 5000;

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});