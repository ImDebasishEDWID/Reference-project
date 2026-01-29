import mongoose, { Schema, Model } from "mongoose";
import { ProductType } from "../../types/product.type";
import { DeliveryOptions, DimensionUnit, WeightUnit } from "../../utils/enum.utils";

type ProductModel = Model<ProductType>;

const ProductSchema: Schema<ProductType> = new Schema<ProductType>(
    {
        sku: { type: String, required: true, unique: true, index: true },
        categoryIds: { type: [Schema.Types.ObjectId], required: true, index: true },
        searchKeywords: { type: [String], default: [], index: true },
        tags: { type: [Schema.Types.ObjectId], default: [], index: true },
        descriptions: {
            title: { type: String, required: true, trim: true },
            description: { type: String, required: true, trim: true },
            highlights: { type: [String], default: [] },
            specifications: { type: Object, default: {} },
            bulletPoints: { type: [String], default: [] },
            shortDescription: { type: String, required: true, trim: true },
            metaTitle: { type: String, trim: true },
            metaDescription: { type: String, trim: true },
            metaKeywords: { type: [String], default: [] },
        },
        pricingAndOffers: {
            price: { type: Number, required: true, index: true },
            currency: { type: String, required: true },
            discount: { type: Number, default: 0 },
            discountPercentage: { type: Number, default: 0 },
            mrp: { type: Number, required: true },
            listPrice: { type: Number },
            salePrice: { type: Number },
            costPrice: { type: Number },
            profit: { type: Number },
            profitMargin: { type: Number },
            taxIncluded: { type: Boolean, required: true },
            taxPercentage: { type: Number, required: true },
            taxAmount: { type: Number, required: true },
            finalPrice: { type: Number, required: true },
        },
        imagesAndMedia: {
            thumbnailImage: { type: String, required: true },
            images: [
                {
                    url: { type: String, required: true },
                    altText: { type: String, required: true },
                    isPrimary: { type: Boolean, required: true },
                    order: { type: Number, required: true },
                },
            ],
            videos: [
                {
                    url: { type: String, required: true },
                    thumbnail: { type: String, required: true },
                    duration: { type: Number, required: true },
                    title: { type: String, required: true },
                    order: { type: Number, required: true },
                },
            ],
        },
        inventory: {
            stockQuantity: { type: Number, required: true },
            lowStockThreshold: { type: Number, required: true },
            inStock: { type: Boolean, required: true, index: true },
            minOrderQuantity: { type: Number, required: true },
            maxOrderQuantity: { type: Number, required: true },
        },
        hasVariants: { type: Boolean, required: true },
        variants: {
            variantAttributes: { type: [String], default: [] },
            defaultVariantId: { type: String },
            variantOptions: [
                {
                    variantId: { type: String, required: true },
                    price: { type: Number, required: true },
                    stockQuantity: { type: Number, required: true },
                    images: { type: [String], default: [] },
                    attributes: { type: Object, required: true },
                },
            ],
        },
        ratingsAndReviews: {
            averageRating: { type: Number, default: 0, index: true },
            totalRatings: { type: Number, default: 0, index: true },
            totalReviews: { type: Number, default: 0, index: true },
            ratingDistribution: {
                5: { type: Number, default: 0 },
                4: { type: Number, default: 0 },
                3: { type: Number, default: 0 },
                2: { type: Number, default: 0 },
                1: { type: Number, default: 0 },
            },
            verifiedPurchaseReviews: { type: Number, default: 0 },
            reviewSummary: {
                positive: { type: Number, default: 0 },
                neutral: { type: Number, default: 0 },
                negative: { type: Number, default: 0 },
            },
        },
        shippingAndLogistics: {
            weight: { type: Number, required: true },
            weightUnit: { type: String, required: true, enum: WeightUnit },
            dimensions: {
                length: { type: Number, required: true },
                width: { type: Number, required: true },
                height: { type: Number, required: true },
                unit: { type: String, required: true, enum: DimensionUnit },
            },
            packageWeight: { type: Number },
            volumetricWeight: { type: Number },
            deliveryOptions: { type: [String], enum: DeliveryOptions, required: true },
            codAvailable: { type: Boolean, required: true, default: false },
            shipsFrom: { type: String, required: true },
        },
        metaAndAnalytics: {
            views: { type: Number, default: 0 },
            conversions: { type: Number, default: 0 },
            conversionRate: { type: Number, default: 0 },
            addToCartCount: { type: Number, default: 0 },
            wishlistCount: { type: Number, default: 0 },
            shareCount: { type: Number, default: 0 },
            clickThroughRate: { type: Number, default: 0 },
            impressions: { type: Number, default: 0 },
            seoScore: { type: Number, default: 0 },
            pageLoadTime: { type: Number, default: 0 },
            bounceRate: { type: Number, default: 0 },
        },
        status: {
            isActive: { type: Boolean, default: true, index: true },
            isPublished: { type: Boolean, default: false, index: true },
            isNew: { type: Boolean, default: false, index: true },
            isOnSale: { type: Boolean, default: false, index: true },
            publishedAt: { type: Date, required: true },
        },
        categorySpecific: {
            type: Schema.Types.Mixed,
            default: {},
        },
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

export const ProductDb: ProductModel = mongoose.model<ProductType>("Product", ProductSchema);
