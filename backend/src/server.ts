import app from './app'
import { env } from './config/env'
import { sequelize } from './config/db';
import "./models/associations"

async function start() {
  try {
    await sequelize.authenticate();

    await sequelize.sync();

    console.log("Database connected");

    app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

start();