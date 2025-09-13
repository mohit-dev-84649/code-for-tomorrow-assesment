import { Router } from "express";
import { createCategory, deleteCategory, deleteService, getAll, serviceList, updateCategory } from "../controller/category.controller";
import { authenticate } from "../middleware/authenticate.middleware";
import { createService, updateService } from "../controller/service.controller";

let categoryRouter = Router();

// category routes
categoryRouter.post('/category', authenticate, createCategory)
categoryRouter.get('/category/:categoryId/services',authenticate, serviceList);
categoryRouter.get('/categories', authenticate, getAll);
categoryRouter.put('/category/:categoryId', authenticate, updateCategory);
categoryRouter.delete('/category/:categoryId', authenticate, deleteCategory);
categoryRouter.delete('/category/:categoryId/service/:serviceId',authenticate, deleteService);

// service routes
categoryRouter.post('/category/:categoryId/service', authenticate, createService);
categoryRouter.put('/category/:categoryId/service/:serviceId', authenticate, updateService)

export default categoryRouter;