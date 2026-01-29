import { Request, Response } from "express";
import { ResponseType } from "../../types/response.type";
import { HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import TagValidator from "../../validators/admin/tag.validator";
import { TagDb } from "../../db/mongo/tag.mongo";
import CommonValidator from "../../validators/common.validator";
import { TagType } from "../../types/tag.type";

export default class TagController {
    public static instance: TagController = new TagController();
    private constructor() {}

    public async create(req: Request, res: Response): Promise<Response> {
        const { error } = TagValidator.instance.createTagSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const newTag = {
            childrenType: req.body.childrenType,
            name: req.body.name,
            description: req.body.description,
            icon: req.body.icon,
            isActive: true,
            isDeleted: false,
        };

        try {
            const resp = await TagDb.create(newTag);
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Tag created successfully",
                data: resp._id,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to create tag",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async update(req: Request, res: Response): Promise<Response> {
        const { error } = TagValidator.instance.updateTagSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.tagId,
        });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error?.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const tagId = req.params.tagId;
        const updateData: Partial<TagType> = {};

        if (req.body.childrenType !== undefined) updateData.childrenType = req.body.childrenType;
        if (req.body.name !== undefined) updateData.name = req.body.name;
        if (req.body.description !== undefined) updateData.description = req.body.description;
        if (req.body.icon !== undefined) updateData.icon = req.body.icon;
        if (req.body.isActive !== undefined) updateData.isActive = req.body.isActive;

        try {
            const resp = await TagDb.findByIdAndUpdate(tagId, updateData, { new: true }).lean();
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Tag not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Tag updated successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update tag",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async delete(req: Request, res: Response): Promise<Response> {
        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.tagId,
        });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const tagId: string = req.params.tagId;

        try {
            const resp = await TagDb.findByIdAndUpdate(tagId, { isDeleted: true }, { new: true }).lean();
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Tag not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Tag deleted successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to delete tag",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async list(req: Request, res: Response): Promise<Response> {
        try {
            const tags = await TagDb.find({ isDeleted: false, isActive: true }).lean();
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Tags retrieved successfully",
                data: tags,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to retrieve tags",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async byId(req: Request, res: Response): Promise<Response> {
        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.tagId,
        });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const tagId: string = req.params.tagId;

        try {
            const tag = await TagDb.findOne({ _id: tagId, isDeleted: false }).lean();
            if (!tag) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Tag not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Tag retrieved successfully",
                data: tag,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to retrieve tag",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
}
