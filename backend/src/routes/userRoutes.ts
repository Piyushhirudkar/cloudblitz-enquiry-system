import { Router } from 'express';
import { getUsers, createUser, updateUser, deleteUser } from '../controllers/userController';
import { validate } from '../middlewares/validate';
import { createUserSchema, updateUserSchema } from '../schemas/userSchema';
import { authenticateJWT, authorizeRoles } from '../middlewares/authMiddleware';

const router = Router();

// Require JWT and Admin role for all user management routes
router.use(authenticateJWT, authorizeRoles('admin'));

router.get('/', getUsers);
router.post('/', validate(createUserSchema), createUser);
router.put('/:id', validate(updateUserSchema), updateUser);
router.delete('/:id', deleteUser);

export default router;
