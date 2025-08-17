import { Router } from "express";
import { getContacts, login, signUp } from "./controller.js";

const routes = Router();

// Get Contacts
routes.get("/api/get-contacts", getContacts);

// Login
routes.post("/api/login", login);

// Sign-up
routes.post("/api/sign-up", signUp);

export default routes;
