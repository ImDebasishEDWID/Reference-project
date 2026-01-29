import { Request, Response } from "express";
import CategoryGroupValidator from "../../validators/admin/category-group.validator";
import { ResponseType } from "../../types/response.type";
import { HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import { CategoryGroupType } from "../../types/category-group.type";
import { CategoryGroupDb } from "../../db/mongo/category-group.mongo";
import CommonValidator from "../../validators/common.validator";

export default class CategoryGroupController {
    public static instance: CategoryGroupController = new CategoryGroupController();
    private constructor() {}

    public async createCategoryGroup(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryGroupValidator.instance.createCategoryGroupSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const newCategoryGroup: CategoryGroupType = {
            name: req.body.name,
            description: req.body.description,
            icon: req.body.icon,
            largeIcon: req.body.largeIcon,
            order: req.body.order,
            isActive: true,
            isDeleted: false,
        };

        try {
            const resp = await CategoryGroupDb.create(newCategoryGroup);
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category group created successfully",
                data: resp._id,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to create category group",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async updateCategoryGroup(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryGroupValidator.instance.updateCategoryGroupSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.categoryGroupId,
        });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const categoryId: string = req.params.categoryGroupId;
        const updateData: Partial<CategoryGroupType> = {};

        if (req.body.name !== undefined) updateData.name = req.body.name;
        if (req.body.description !== undefined) updateData.description = req.body.description;
        if (req.body.icon !== undefined) updateData.icon = req.body.icon;
        if (req.body.largeIcon !== undefined) updateData.largeIcon = req.body.largeIcon;
        if (req.body.isActive !== undefined) updateData.isActive = req.body.isActive;
        if (req.body.order !== undefined) updateData.order = req.body.order;

        try {
            const resp = await CategoryGroupDb.findByIdAndUpdate(categoryId, updateData, { new: true });
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category group not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category group updated successfully",
                data: resp,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update category group",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async deleteCategoryGroup(req: Request, res: Response): Promise<Response> {
        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.categoryGroupId,
        });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const categoryId: string = req.params.categoryGroupId;

        try {
            const resp = await CategoryGroupDb.findByIdAndUpdate(categoryId, { isDeleted: true }, { new: true });
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category group not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category group deleted successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to delete category group",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async getCategoryGroupById(req: Request, res: Response): Promise<Response> {
        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.categoryGroupId,
        });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const categoryId: string = req.params.categoryGroupId;

        try {
            const resp = await CategoryGroupDb.findById(categoryId);
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Category group not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category group fetched successfully",
                data: resp,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to fetch category group",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async listCategoryGroups(req: Request, res: Response): Promise<Response> {
        try {
            const categoryGroups = await CategoryGroupDb.find({ isDeleted: false, isActive: true }).sort({ order: 1 });
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category groups fetched successfully",
                data: categoryGroups,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to fetch category groups",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async reorderCategoryGroups(req: Request, res: Response): Promise<Response> {
        const { error } = CategoryGroupValidator.instance.reorderCategoryGroupsSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const categoryGroupIdsInOrder: string[] = req.body.categoryGroupIdsInOrder;

        try {
            for (let index = 0; index < categoryGroupIdsInOrder.length; index++) {
                const categoryId = categoryGroupIdsInOrder[index];
                await CategoryGroupDb.findByIdAndUpdate(categoryId, { order: index });
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category groups reordered successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to reorder category groups",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
}
