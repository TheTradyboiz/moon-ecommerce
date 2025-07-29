export default function (
    order: Pick<
        Models.Order.Select,
        | "country"
        | "state"
        | "city"
        | "addressLine"
        | "complementaryAddressLine"
        | "company"
        | "postalCode"
    >,
) {
    return [
        `${order.country}, ${order.state}, ${order.city}`,
        order.addressLine,
        order.complementaryAddressLine,
        order.company,
        order.postalCode
            ? order.postalCode.startsWith("#")
                ? order.postalCode
                : `#${order.postalCode}`
            : undefined,
    ]
        .filter(Boolean)
        .join(". ");
}
