import express from 'express';
import cors from 'cors';
import session from 'express-session';

const app = express();
const apiRouter = express.Router();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1', apiRouter);
app.use(
  session({
    secret: 'secret sign cookie',
    resave: false,
    saveUninitialized: false,
  })
);

const corsOptions = {
  origin: '*',
  method: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));

app.get('/', (req, res) => {
    req.session.isAuth = true;
    console.log(req.session)

    console.log(req.session.id)
  res.send('authentication service');
});

app.listen(4000, () => {
  console.log('Server is running on port 4000');
});
