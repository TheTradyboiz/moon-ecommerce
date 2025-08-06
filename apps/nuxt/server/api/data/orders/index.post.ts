// import { z } from "zod";
// import { pipe } from "effect";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "order-created";

// const BodySchema = z.object({
//     addressId: z.coerce.number(),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode> => {
//         const session = await Users.getSession(event);

//         const user = await Users.get({ id: (session.user as User).id });

//         const { addressId } = await readValidatedBody(event, BodySchema.parse);

//         const shoppingBag = await ShoppingBag.getOrCreate({ userId: user.id });
//         const productIds = await useDrizzle()
//             .select({
//                 productId: tables.shoppingBagProducts.productId,
//                 quantity: tables.shoppingBagProducts.quantity,
//             })
//             .from(tables.shoppingBagProducts)
//             .where(
//                 eq(tables.shoppingBagProducts.shoppingBagId, shoppingBag.id),
//             );

//         if (!productIds.length)
//             throw createError({ statusCode: 400, statusMessage: "empty_cart" });

//         const productQuantitiesMap = new Map(
//             productIds.map((product) => [product.productId, product.quantity]),
//         );

//         const products = await useDrizzle()
//             .select()
//             .from(tables.products)
//             .where(
//                 inArray(
//                     tables.products.id,
//                     productIds.map((product) => product.productId),
//                 ),
//             );

//         const currencies = Array.from(
//             new Set(products.map((product) => product.currency)),
//         );

//         if (currencies.length > 1)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "order_mixed_currencies",
//             });

//         const mainCurrency = currencies[0];

//         const notEnoughInventory = products.some((product) => {
//             if (product.status !== "in-stock") return true;

//             const quantity = productQuantitiesMap.get(product.id);

//             if (!quantity) return true;

//             if (
//                 quantity + product.reservedQuantity >
//                 product.quantityInInventory
//             )
//                 return true;

//             return false;
//         });

//         if (notEnoughInventory)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "not_enough_inventory",
//             });

//         const filteredProducts = pipe(
//             await Promise.all(
//                 products.map(async (product) => {
//                     const quantity = productQuantitiesMap.get(product.id);

//                     if (!quantity) return;

//                     const [updatedProduct] = await useDrizzle()
//                         .update(tables.products)
//                         .set({
//                             reservedQuantity:
//                                 product.reservedQuantity + quantity,
//                         })
//                         .where(eq(tables.products.id, product.id))
//                         .returning();

//                     return { ...updatedProduct, quantity };
//                 }),
//             ),
//             (products) => products.filter((product) => product !== undefined),
//         );

//         const [address] = await useDrizzle()
//             .select()
//             .from(tables.userAddresses)
//             .where(eq(tables.userAddresses.id, addressId))
//             .limit(1);

//         if (!address)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "address_not_found",
//             });

//         await useDrizzle().transaction(async (tx) => {
//             const [order] = await tx
//                 .insert(tables.orders)
//                 .values({
//                     userId: user.id,
//                     currency: mainCurrency,
//                     firstName: address.firstName,
//                     lastName: address.lastName,
//                     phone: address.phone,
//                     addressLine: address.addressLine,
//                     complementaryAddressLine: address.complementaryAddressLine,
//                     company: address.company,
//                     postalCode: address.postalCode,
//                     country: address.country,
//                     state: address.state,
//                     city: address.city,
//                 })
//                 .returning();

//             await tx.insert(tables.ordersProducts).values(
//                 filteredProducts.map<Models.Order.Product.Insert>(
//                     (product) => ({
//                         orderId: order.id,
//                         productId: product.id,
//                         priceAtTime: product.fullPrice,
//                         discountAtTime: product.discount,
//                         quantity: product.quantity,
//                     }),
//                 ),
//             );
//         });

//         await ShoppingBag.clear({ id: shoppingBag.id });

//         return {
//             code: "order-created",
//         };
//     },
// );
