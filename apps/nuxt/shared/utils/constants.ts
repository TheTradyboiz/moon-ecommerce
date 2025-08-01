export const CONSTANTS = {
    COMPONENTS: {
        BREADCRUMB: {
            MAX_ITEMS: 3,
        },
        HOME: {
            FEATURED_COLLECTION_COUNT: 2,
        },
        PAGINATION: {
            MAX_ITEMS: 7,
        },
        PRODUCTS: {
            PAGINATION: {
                PAGE_SIZE: 12,
            },
        },
    },
    COMPOSABLES: {
        USE_MODAL: {
            STORAGE_LENGTH: 3,
        },
    },
    VALIDATION: {
        MIN_PASSWORD_LENGTH: 6,
        PHONE_COUNTRY_CODE_REGEX: /^\+\d{1,4}$/,
        PHONE_REGEX: /^\d{10,}$/,
        PHONE_WITH_COUNTRY_CODE_REGEX: /^\+[0-9]{10,}$/,
        PHONE_OR_PHONE_WITH_COUNTRY_CODE_REGEX: /^(\d{10,}|\+\d{10,})$/,
    },
} as const;
