const ROLE_HIERARCHY: Record<Models.User.Roles, Models.User.Roles[]> = {
    user: [],
    admin: ["user"],
} as const;

const ROLES = {
    user: {
        "user-address": {
            create: true,
            view: ({ user, data }) => {
                if (!data)
                    return false;
                return user.id === data.userId;
            },
            update: ({ user, data }) => {
                if (!data)
                    return false;
                return user.id === data.userId;
            },
            delete: ({ user, data }) => {
                if (!data)
                    return false;
                return user.id === data.userId && !data.isDefault;
            },
        },
        "orders": {
            create: true,
            view: ({ user, data }) => {
                if (!data)
                    return false;
                return user.id === data.userId;
            },
        },
    },
    admin: {
        images: {
            create: true,
            delete: true,
        },
        orders: {
            view: true,
        },
        collections: {
            create: true,
            view: true,
            update: true,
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

    return applicableRoles.some((role: keyof typeof ROLES) => {
        const rolePermissions = ROLES[role];

        if (!rolePermissions || !(model in rolePermissions))
            return false;

        const modelPermissions
            = rolePermissions[model as keyof typeof rolePermissions];

        if (!modelPermissions || !(action in modelPermissions))
            return false;

        const actionPermission
            = modelPermissions[action as keyof typeof modelPermissions];

        if (!actionPermission)
            return false;

        if (typeof actionPermission === "boolean")
            return actionPermission;

        if (typeof actionPermission === "function")
            return actionPermission({ user, data });

        return false;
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
    return items.filter(item => hasPermission(user, action, model, item));
}
