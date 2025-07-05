import { Truck, Shield, RefreshCw } from "lucide-vue-next";

export default function () {
    const features: Components.Home.Feature[] = [
        {
            icon: Truck,
            title: "components.features.shipping.title",
            description: "components.features.shipping.description",
            bg: "bg-green-100",
            iconColor: "text-green-600",
        },
        {
            icon: Shield,
            title: "components.features.secure.title",
            description: "components.features.secure.description",
            bg: "bg-blue-100",
            iconColor: "text-blue-600",
        },
        {
            icon: RefreshCw,
            title: "components.features.returns.title",
            description: "components.features.returns.description",
            bg: "bg-purple-100",
            iconColor: "text-purple-600",
        },
    ];

    return {
        features: readonly(features),
    };
}
