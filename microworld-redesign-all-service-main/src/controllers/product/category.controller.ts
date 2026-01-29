import { Request, Response } from "express";
import { CategoryDb } from "../../db/mongo/category.mongo";
import { HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import { ResponseType } from "../../types/response.type";
import { CategoryType } from "../../types/category.type";
import { CategoryGroupType } from "../../types/category-group.type";

export default class CategoryController {
    public static instance: CategoryController = new CategoryController();
    private constructor() {}

    public async getCategoryList(req: Request, res: Response): Promise<Response> {
        try {
            const categories = await CategoryDb.find({ isDeleted: false, isActive: true }).sort({ order: 1 }).populate("categoryGroupIds", "-isDeleted -isActive -__v -createdAt -updatedAt").lean();

            const onlyCategories: CategoryType[] = categories.filter((category) => {
                return !category.categoryGroupIds || category.categoryGroupIds.length === 0;
            });

            const allCategoryGroups: CategoryGroupType[] = [];
            categories.forEach((category) => {
                if (category.categoryGroupIds && category.categoryGroupIds.length > 0) {
                    category.categoryGroupIds.forEach((group) => {
                        const groupObj = group as CategoryGroupType;
                        if (!allCategoryGroups.find((g) => g._id?.toString() === groupObj._id?.toString())) {
                            allCategoryGroups.push(groupObj);
                        }
                    });
                }
            });
            allCategoryGroups.forEach((group) => {
                const thisGroupCategories: CategoryType[] = [];
                categories.forEach((category) => {
                    if (category.categoryGroupIds && category.categoryGroupIds.length > 0) {
                        category.categoryGroupIds.forEach((groupId) => {
                            const groupIdObj = groupId as CategoryGroupType;
                            if (groupIdObj._id?.toString() === group._id?.toString()) {
                                const newCategory = { ...category };
                                delete newCategory.categoryGroupIds;
                                thisGroupCategories.push(newCategory);
                            }
                        });
                    }
                });
                group.categories = thisGroupCategories;
            });

            allCategoryGroups.sort((a, b) => a.order - b.order);

            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Category list fetched successfully",
                data: {
                    categories: onlyCategories,
                    categoryGroups: allCategoryGroups,
                },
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
}
