import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import app from './app.js';

connectDB()
  .then(() => app.listen(env.port, () => console.log(`API on :${env.port}`)))
  .catch(err => {
    console.error('DB connect error', err);
    process.exit(1);
  });
