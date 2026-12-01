import express  from 'express';
import configDotenv from './config/dotenv';
import cors from 'cors';
import routes from './Routes';
import { createServer } from 'http';
import Controller from './Controller';
configDotenv();

const app = express();
const server = createServer(app);
const port = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(routes);
Controller.createView()

app.get('/', (req, res) => {
  res.send('Hello World!')
});

server.listen(3333, () => {
  console.log('Servidor rodando na porta 3333');
});
app.listen({ host: '0.0.0.0', port: 3333 }, () => {
console.log(`${process.env.APP_NAME} app listening at http://localhost:${port}`);
});


    