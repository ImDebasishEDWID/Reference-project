import { Schema } from "mongoose";
import { Currency, DeliveryOptions, DimensionUnit, WeightUnit } from "../utils/enum.utils";

export type ProductType = {
    _id?: Schema.Types.ObjectId;
    sku: string;
    categoryIds: (string | Schema.Types.ObjectId)[];
    searchKeywords: string[];
    tags: (string | Schema.Types.ObjectId)[];
    descriptions: {
        title: string;
        description: string;
        highlights?: string[];
        specifications?: Record<string, string>;
        bulletPoints?: string[];
        shortDescription: string;
        metaTitle?: string;
        metaDescription?: string;
        metaKeywords?: string[];
    };
    pricingAndOffers: {
        price: number;
        currency: Currency;
        discount?: number;
        discountPercentage?: number;
        mrp: number;
        listPrice?: number;
        salePrice?: number;
        costPrice?: number;
        profit?: number;
        profitMargin?: number;
        taxIncluded: boolean;
        taxPercentage: number;
        taxAmount: number;
        finalPrice: number;
    };
    imagesAndMedia: {
        thumbnailImage: string;
        images: {
            url: string;
            altText: string;
            isPrimary: boolean;
            order: number;
        }[];
        videos: {
            url: string;
            thumbnail: string;
            duration: number;
            title: string;
            order: number;
        }[];
    };
    inventory: {
        stockQuantity: number;
        lowStockThreshold: number;
        inStock: boolean;
        minOrderQuantity: number;
        maxOrderQuantity: number;
    };
    hasVariants: boolean;
    variants?: {
        variantAttributes: string[];
        defaultVariantId: string;
        variantOptions: {
            variantId: string;
            attributes: Record<string, string | number | null | boolean | string[] | number[] | object>;
            price: number;
            stockQuantity: number;
            images: string[];
        }[];
    };
    ratingsAndReviews: {
        averageRating: number;
        totalRatings: number;
        totalReviews: number;
        ratingDistribution: {
            "5": number;
            "4": number;
            "3": number;
            "2": number;
            "1": number;
        };
        verifiedPurchaseReviews: number;
        reviewSummary: {
            positive: number;
            neutral: number;
            negative: number;
        };
    };
    shippingAndLogistics?: {
        weight: number;
        weightUnit: WeightUnit;
        dimensions: {
            length: number;
            width: number;
            height: number;
            unit: DimensionUnit;
        };
        packageWeight?: number;
        volumetricWeight?: number;
        deliveryOptions: DeliveryOptions[];
        codAvailable: boolean;
        shipsFrom: string;
    };
    metaAndAnalytics: {
        views: number;
        conversions: number;
        conversionRate: number;
        addToCartCount: number;
        wishlistCount: number;
        shareCount: number;
        clickThroughRate: number;
        impressions: number;
        seoScore: number;
        pageLoadTime: number;
        bounceRate: number;
    };
    status: {
        isActive: boolean;
        isPublished: boolean;
        isNew: boolean;
        isOnSale: boolean;
        publishedAt?: Date;
    };
    createdAt?: Date;
    updatedAt?: Date;
    categorySpecific: Record<string, Record<string, string | Schema.Types.ObjectId | number | boolean | string[] | number[] | object>>;
};
