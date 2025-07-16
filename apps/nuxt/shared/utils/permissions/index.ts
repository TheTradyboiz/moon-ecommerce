const ROLE_HIERARCHY: Record<Models.User.Roles, Models.User.Roles[]> = {
    user: [],
    admin: ["user"],
} as const;

const ROLES = {
    user: {
        "user-address": {
            create: true,
            view: ({ user, data }) => {
                if (!data) return false;
                return user.id === data.userId;
            },
            update: ({ user, data }) => {
                if (!data) return false;
                return user.id === data.userId;
            },
            delete: ({ user, data }) => {
                if (!data) return false;
                return user.id === data.userId && !data.isDefault;
            },
        },
    },
    admin: {
        images: {
            create: true,
            delete: true,
        },
    },
} as const satisfies ABAC.PermissionsWithRoles;

function getRoleHierarchy(role: Models.User.Roles): Models.User.Roles[] {
    return ROLE_HIERARCHY[role] || [];
}

export function hasPermission<
    Model extends keyof ABAC.PermissionsWithModels,
    SelectedAction extends ABAC.PermissionsWithModels[Model]["action"],
>(
    user: Models.User.Select,
    action: SelectedAction,
    model: Model,
    data?: ABAC.PermissionsWithModels[Model]["dataType"],
) {
    const applicableRoles = [user.role, ...getRoleHierarchy(user.role)];

    return applicableRoles.some((role) => {
        const permission =
            ROLES[role]?.[model as keyof (typeof ROLES)[typeof role]]?.[action];

        if (!permission) return false;

        if (typeof permission === "boolean") return permission;

        return (permission as Function)({ data, user });
    });
}

export function filterByPermission<
    Model extends keyof ABAC.PermissionsWithModels,
    SelectedAction extends ABAC.PermissionsWithModels[Model]["action"],
    DataType extends ABAC.PermissionsWithModels[Model]["dataType"],
>(
    user: Models.User.Select,
    action: SelectedAction,
    model: Model,
    items: DataType[],
): DataType[] {
    return items.filter((item) => hasPermission(user, action, model, item));
}
