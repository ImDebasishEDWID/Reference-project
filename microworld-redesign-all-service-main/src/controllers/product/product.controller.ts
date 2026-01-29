// import { Request, Response } from 'express';
// import ProductValidator from '../../validators/product.validator';

// export default class ProductController {
//     public static instance: ProductController = new ProductController();
//     private constructor() {}

//     public async getProductList(req: Request, res: Response): Promise<Response> {
//         const {error} = ProductValidator.instance.getProductList.validate(req.query);
//         if (error) {
//             return res.status(400).json({
//                 status: 'error',
//                 message: error.details[0].message,
//             });
//         }
//     }
// }
