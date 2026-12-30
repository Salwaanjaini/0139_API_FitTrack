import {Router} from 'express';import {authenticate,authorize} from '../middlewares/auth.js';import {adminOnly} from '../constants/resources.js';import {list,detail,create,update,remove} from '../controllers/resourceController.js';
export function createResourceRouter(name){const r=Router();r.use(authenticate);r.get('/',list(name));r.get('/:id',detail(name));if(adminOnly.has(name)){r.post('/',authorize('admin'),create(name));r.put('/:id',authorize('admin'),update(name));r.delete('/:id',authorize('admin'),remove(name));}else{r.post('/',create(name));r.put('/:id',update(name));r.delete('/:id',remove(name));}return r;}
const owner = (c, u) =>
    c.owner && u.role !== 'admin'
        ? {
            sql: ` AND ${c.owner}=?`,
            values: [u.id]
        }
        : {
            sql: '',
            values: []
        };