import { Request, Response } from "express";
import multer from "multer";
import { PutObjectCommand, PutObjectCommandInput, S3Client } from "@aws-sdk/client-s3";
import EnvData from "../../data/env.data";
import { ResponseType } from "../../types/response.type";
import { HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";

export default class MediaController {
    public static instance: MediaController = new MediaController();
    private s3Client: S3Client;
    private upload: multer.Multer;

    private constructor() {
        this.s3Client = new S3Client({
            region: EnvData.DIGITAL_OCEAN_SPACES_REGION,
            endpoint: EnvData.DIGITAL_OCEAN_SPACES_ENDPOINT,
            credentials: {
                accessKeyId: EnvData.DIGITAL_OCEAN_ACCESS_KEY || "",
                secretAccessKey: EnvData.DIGITAL_OCEAN_SPACES_SECRET || "",
            },
        });

        const storage = multer.memoryStorage();
        this.upload = multer({ storage: storage });
    }

    // Methods for media handling would go here
    public async profilePicUpload(req: Request, res: Response): Promise<Response> {
        try {
            const uploadSingle = this.upload.single("profilePic");

            return new Promise((resolve) => {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                uploadSingle(req, res, async (err: any) => {
                    console.log("Starting profile picture upload...");
                    if (err) {
                        const responseData: ResponseType = {
                            status: ResponseStatus.ERROR,
                            message: err instanceof Error ? err.message : String(err),
                        };
                        return resolve(res.status(HttpStatusCode.BAD_REQUEST).json(responseData));
                    }
                    if (!req.file) {
                        const responseData: ResponseType = {
                            status: ResponseStatus.ERROR,
                            message: "No file uploaded",
                        };
                        return resolve(res.status(HttpStatusCode.BAD_REQUEST).json(responseData));
                    }

                    const file = req.file;
                    const fileName = `dev/ludo-verse/profile-pics/${Date.now()}-${file.originalname.toLowerCase().replace(/\s+/g, "-")}`;

                    const params: PutObjectCommandInput = {
                        Bucket: EnvData.DIGITAL_OCEAN_SPACES_BUCKET || "",
                        ACL: "public-read",
                        Key: fileName,
                        Body: file.buffer,
                        ContentType: file.mimetype,
                        ContentLength: file.size,
                    };

                    try {
                        const command = new PutObjectCommand(params);
                        await this.s3Client.send(command);
                        const fileUrl = `${EnvData.DIGITAL_OCEAN_SPACES_BASE_URL}${fileName}`;
                        const finalResponse: ResponseType = {
                            status: ResponseStatus.SUCCESS,
                            message: "File uploaded successfully",
                            data: {
                                url: fileUrl,
                            },
                        };
                        return resolve(res.status(HttpStatusCode.OK).json(finalResponse));
                    } catch (uploadErr) {
                        console.log("Error uploading file:", uploadErr);

                        const responseData: ResponseType = {
                            status: ResponseStatus.ERROR,
                            message: uploadErr instanceof Error ? uploadErr.message : String(uploadErr),
                        };
                        return resolve(res.status(HttpStatusCode.BAD_REQUEST).json(responseData));
                    }
                });
            });
        } catch (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error instanceof Error ? error.message : String(error),
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
}
