import express from 'express';
import cors from 'cors';
import logger from 'pino-http';

import ErrorHandler from './middlewares/error-handler.js';
import router from './routes/index.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(
  logger({
    enabled: process.env.NODE_ENV !== 'test',
    // Override attribute keys for the log object
    customAttributeKeys: {
      req: 'request',
      res: 'response',
      err: 'error',
      responseTime: 'timeTaken'
    }
  })
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  const oldSend = res.send;
  res.send = (body) => {
    res.send = oldSend;

    return res.send({
      success: body?.message?.toLowerCase().includes('success'),
      data: body.data,
      message: body.message || 'success'
    });
  };
  next();
});

app.use('/todos', router);
app.use(ErrorHandler);

app.listen(port, (error) => {
  if (error) {
    console.log({ error: true, message: error.message });
  } else {
    console.log(`app listening on port ${port}`);
  }
});

export default app;
