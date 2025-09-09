import express from 'express';
import {  type Request, type Response, type NextFunction } from 'express';
import Product from './models/Product';
import db from './utils/db';
import createError from 'http-errors';

const app = express();
app.use(express.json());


// sync
// await db.sync({ force: true });
await db.sync({ alter: true });


//route
/* ------------------ get all prodcts ---------------- */
app.get("/api/products", async (req,res, next) => {
    try {
        const products = await Product.findAll();
        res.json({ products });
    } catch (error) {
        next(error);
    }
})


/* ------------------ get prodcts by id ---------------- */
app.get('/api/products/:pid', async (req, res, next) => {
    const {pid} = req.params;

    try {
         const result = await Product.findByPk(pid);
         if(!result) throw new Error("No product was found")
         res.json({result});
    } catch (error) {
        next(error);
    }
})




/* ------------------ create new produxt ---------------- */
app.post("/api/products", async(req, res, next) => {
    try {
        
        const { title, price, desc, category } = req.body;

        // const result = await Product.create({ title, price, desc, category });
        const newProduct = new Product({ title, price, desc, category })
        const result = await newProduct.save();
        
        res.status(201).json({result})

    } catch (error) {
        next(error)
    }
});

/* ---------------------  update a product by id  ------------------- */

app.patch('/api/products/:pid', async(req, res, next) => {
    const { pid } = req.params;

    try {
        
        const product = await Product.findByPk(pid);
        if(!product) {
            throw new Error("No product was found.")
        }

        // product.price = req.body.price;
        /*for (let key in req.body){
            product[key] = req.body[key];
        }
        const result = await product.save();*/

        const result = await Product.update(
            {price: req.body.price, desc: req.body.desc},
            { where: { id: pid }}
        );

        res.status(200).json({result})

    } catch (error) {
        next(error)
    }
})


/* ---------- delete a product by id ---------- */
app.delete('/api/products/:pid', async(req, res, next) => {
    const { pid } = req.params;

    try {
        const product = await Product.findByPk(pid);
        if(!product){
            throw new Error("No product was found.")
        }

        // Product.destroy({where: {id: pid}});
        const result = await product.destroy();
        res.status(200).json({result})

    } catch (error) {
        
    }
})










// error handler



interface HttpError extends Error {
  status?: number;
}


app.use((req, res, next)=> {
    const err = new Error('Route not defined') as Error & { status?: number };
    err.status = 404;

    next(err);
})

app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
    if(err) {
        res.status(err.status || 500).json({
            error: err.message,
        });
    }
    next();
})










const port = process.env.PORT || 5005;
app.listen(port, () => console.log(`🚀 server is up on: http://localhost:${port}`));