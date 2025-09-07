const express = require('express');
const app = express();
const path = require('path');

// routers (DB-backed)
const bookRouter = require('./routes/bookRoutes');
const userRouter = require('./routes/userRoutes');
const orderRouter = require('./routes/orderRoutes');
const reviewRouter = require('./routes/reviewRoutes');

// FS-backed routers
const bookFsRouter = require('./routes/bookRoutes_fs');
const userFsRouter = require('./routes/userRoutes_fs');

// middleware
app.use(express.json());

// mount routers
app.use('/', bookRouter);
app.use('/', userRouter);
app.use('/', orderRouter);
app.use('/', reviewRouter);

// mount FS routers as well
app.use('/', bookFsRouter);
app.use('/', userFsRouter);

// basic health check
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// error handler
app.use((err, req, res, next) => {
  // minimal error response
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
});

// start server only when run directly
if (require.main === module) {
  const port = process.env.PORT || 8080;
  app.listen(port, () => console.log(`Server listening on port ${port}`));
}

module.exports = app;
