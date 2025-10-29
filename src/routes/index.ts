import express from 'express';
import {testMethod} from "../controllers/TestController";

const routes = express.Router();

routes.get('/test', testMethod);

export default routes;