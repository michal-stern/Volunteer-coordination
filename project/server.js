const express = require('express');
const app = express();
require('dotenv').config();

const hostName = process.env.HOST_NAME || '127.0.0.1';
const port = process.env.PORT || 3000;

app.use(express.json());


const requestRouter = require('./Routers/request.router');
app.use('/api/requests', requestRouter);


const volunteerRouter = require('./Routers/volunteer.router');
app.use('/api/volunteers', volunteerRouter);


app.use((err, req, res, next) => {
    console.log(err);
    res.status(500).send('An error occurred, please try later...')

}

)

app.listen(port, hostName, () => {
    console.log(`Server is up in address http://${hostName}:${port}`);
})