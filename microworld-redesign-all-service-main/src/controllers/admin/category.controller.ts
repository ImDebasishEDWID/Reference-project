import { Request, Response } from "express";
import CategoryValidator from "../../validators/admin/category.validator";
import { ResponseType } from "../../types/response.type";
import { HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import { CategoryType } from "../../types/category.type";
import { CategoryDb } from "../../db/mongo/category.mongo";
import CommonValidator from "../../validators/common.validator";

export default class CategoryController {
    public static instance: CategoryController = new CategoryController();
    private constructor() {}

    public async createCategory(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryValidator.instance.createCategorySchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const newCategory: CategoryType = {
            name: req.body.name,
            description: req.body.description,
            icon: req.body.icon,
            largeIcon: req.body.largeIcon,
            order: req.body.order,
            isActive: true,
        };
        try {
            const resp = await CategoryDb.create(newCategory);
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category created successfully",
                data: resp._id,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to create category",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async categoryList(req: Request, res: Response): Promise<Response> {
        try {
            const categories = await CategoryDb.find({ isDeleted: false, isActive: true }).sort({ order: 1 });
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category list fetched successfully",
                data: categories,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to fetch category list",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async getCategoryById(req: Request, res: Response): Promise<Response> {
        const errorParams = CommonValidator.instance.idSchema.validate({ id: req.params.categoryId });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const categoryId: string = req.params.categoryId;

        try {
            const resp = await CategoryDb.findById(categoryId);
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category fetched successfully",
                data: resp,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to fetch category",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async updateCategory(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryValidator.instance.updateCategorySchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const errorParams = CommonValidator.instance.idSchema.validate({ id: req.params.categoryId });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const categoryId: string = req.params.categoryId;
        const updateData: Partial<CategoryType> = {};

        if (req.body.name) updateData.name = req.body.name;
        if (req.body.description) updateData.description = req.body.description;
        if (req.body.icon) updateData.icon = req.body.icon;
        if (req.body.largeIcon) updateData.largeIcon = req.body.largeIcon;
        if (req.body.order !== undefined) updateData.order = req.body.order;
        if (req.body.isActive !== undefined) updateData.isActive = req.body.isActive;

        try {
            const resp = await CategoryDb.findByIdAndUpdate(categoryId, updateData, { new: true });
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category updated successfully",
                data: resp,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update category",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
    public async deleteCategory(req: Request, res: Response): Promise<Response> {
        const errorParams = CommonValidator.instance.idSchema.validate({ id: req.params.categoryId });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const categoryId: string = req.params.categoryId;

        try {
            const resp = await CategoryDb.findByIdAndUpdate(categoryId, { isDeleted: true }, { new: true });
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category deleted successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to delete category",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async updateCategoryGroup(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryValidator.instance.updateCategoryGroupSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.categoryId,
        });

        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const categoryId = req.params.categoryId;

        const categoryGroupIds: string[] = req.body.categoryGroupIds;
        try {
            const resp = await CategoryDb.updateOne({ _id: categoryId }, { $set: { categoryGroupIds: categoryGroupIds } });
            if (resp.modifiedCount === 0) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category not found or category groups are the same",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category groups updated successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update category groups",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
    public async reorderCategories(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryValidator.instance.reorderCategoriesSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const categoryIdsInOrder: string[] = req.body.categoryIdsInOrder;
        try {
            for (let index = 0; index < categoryIdsInOrder.length; index++) {
                const categoryId = categoryIdsInOrder[index];
                await CategoryDb.findByIdAndUpdate(categoryId, { order: index });
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Categories reordered successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to reorder categories",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
    public async categorySpecificAttributesManage(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryValidator.instance.categorySpecificAttributesManageSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.categoryId,
        });

        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const categoryId = req.params.categoryId;

        const categorySpecific: Record<string, string | number | boolean | string[] | number[] | object> = req.body.categorySpecific;
        try {
            const resp = await CategoryDb.findByIdAndUpdate(categoryId, { $set: { categorySpecific: categorySpecific } }, { new: true });
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category specific attributes updated successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update category specific attributes",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async tagManagement(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryValidator.instance.tagManagementSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.categoryId,
        });

        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const categoryId = req.params.categoryId;

        const tags: string[] = req.body.tags;
        try {
            const resp = await CategoryDb.findByIdAndUpdate(categoryId, { $set: { tags: tags } }, { new: true });
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category tags updated successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);

            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update category tags",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
}
