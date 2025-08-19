declare global {
    namespace ABAC {
        type Action = "view" | "create" | "delete" | "update";

        type MakePermissionsWithModels<T extends Record<string, unknown>> = {
            [K in keyof T]: {
                dataType: T[K];
                action: ABAC.Action;
            };
        };

        type PermissionsWithModels = ABAC.MakePermissionsWithModels<{
            images: Models.Image.Base;
            "user-address": Models.User.Address.Select;
            orders: Models.Order.Select;
            collections: Models.Collection.Base;
        }>;

        interface CheckPermissionArgs<DataType extends object> {
            data?: DataType;
            user: Models.User.Select;
        }

        type CheckPermission<K extends keyof ABAC.PermissionsWithModels> =
            | boolean
            | (({
                  data,
                  user,
              }: ABAC.CheckPermissionArgs<
                  ABAC.PermissionsWithModels[K]["dataType"]
              >) => boolean);

        type PermissionsWithRoles = {
            [R in Models.User.Roles]: Partial<{
                [K in keyof ABAC.PermissionsWithModels]: Partial<{
                    [Action in ABAC.PermissionsWithModels[K]["action"]]: ABAC.CheckPermission<K>;
                }>;
            }>;
        };
    }
}

export {};
