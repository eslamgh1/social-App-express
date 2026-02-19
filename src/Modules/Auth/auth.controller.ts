import { Router } from "express";
import AuthenticationService  from "./auth.service";

const router :Router = Router();

router.get('/signup', AuthenticationService.signup);
router.get('/login', AuthenticationService.login);

export default router;