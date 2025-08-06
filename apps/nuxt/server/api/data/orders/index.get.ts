// import { z } from "zod";
// import { pipe } from "effect";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "orders-sent";

// interface Schema {
//     data: Prettify<
//         Models.Order.Select & {
//             product: Prettify<
//                 Omit<Models.Product.Base, "categories" | "ratings"> & {
//                     mainImage: Models.Image.Base;
//                 }
//             >;
//             itemCount: number;
//             total: string;
//             currency: Models.Currency.Types;
//         }
//     >[];
//     meta: Models.PaginationMeta;
// }

// const QuerySchema = z.object({
//     page: z.coerce.number().default(1),
//     pageSize: z.coerce.number().optional().default(10),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await Users.getSession(event);
//         const user = await Users.get({ id: (session.user as User).id });

//         const { page, pageSize } = QuerySchema.parse(getQuery(event));

//         const [orders, [ordersCount]] = await Promise.all([
//             useDrizzle()
//                 .select()
//                 .from(tables.orders)
//                 .where(eq(tables.orders.userId, user.id))
//                 .orderBy(desc(tables.orders.createdAt))
//                 .offset((page - 1) * pageSize)
//                 .limit(pageSize),

//             useDrizzle()
//                 .select({ count: count() })
//                 .from(tables.orders)
//                 .where(eq(tables.orders.userId, user.id)),
//         ]);

//         const orderIds = orders.map((order) => order.id);

//         if (!orderIds.length) {
//             return {
//                 code: "orders-sent",
//                 meta: {
//                     page,
//                     pageSize,
//                     total: 0,
//                     totalPages: 0,
//                 },
//                 data: [],
//             };
//         }

//         const [orderProducts, orderItemCounts] = await Promise.all([
//             useDrizzle()
//                 .select()
//                 .from(tables.ordersProducts)
//                 .where(inArray(tables.ordersProducts.orderId, orderIds))
//                 .orderBy(
//                     asc(tables.ordersProducts.orderId),
//                     desc(tables.ordersProducts.createdAt),
//                 ),

//             useDrizzle()
//                 .select({
//                     orderId: tables.ordersProducts.orderId,
//                     itemCount: count().as("itemCount"),
//                 })
//                 .from(tables.ordersProducts)
//                 .where(inArray(tables.ordersProducts.orderId, orderIds))
//                 .groupBy(tables.ordersProducts.orderId),
//         ]);

//         const orderProductMap = new Map<
//             Models.Order.Select["id"],
//             Models.Order.Product.Select["productId"]
//         >(orderProducts.map((entry) => [entry.orderId, entry.productId]));

//         const orderItemCountMap = new Map(
//             orderItemCounts.map((item) => [item.orderId, item.itemCount]),
//         );

//         const products = await useDrizzle().query.products.findMany({
//             with: {
//                 translations: true,
//                 images: true,
//             },
//             where: inArray(
//                 tables.products.id,
//                 Array.from(new Set(orderProductMap.values())),
//             ),
//         });

//         const productsMap = new Map(
//             products.map((product) => [product.id, product]),
//         );

//         const imagesIds = Array.from(
//             new Set(
//                 products.flatMap((product) =>
//                     product.images.map((image) => image.imageId),
//                 ),
//             ),
//         );

//         const images = await Images.getInArray(imagesIds);
//         const imagesMap = Images.toMap(images);

//         const data = pipe(
//             await Promise.all(
//                 orders.map(async (order) => {
//                     const productId = orderProductMap.get(order.id);
//                     if (!productId) return;

//                     const product = productsMap.get(productId);
//                     if (!product) return;

//                     const orderProduct = orderProducts.find(
//                         (op) =>
//                             op.orderId === order.id &&
//                             op.productId === productId,
//                     );

//                     if (!orderProduct) return;

//                     const mainImage = await processImage(
//                         Images.getMainImage(product.images, imagesMap),
//                         "card",
//                     );

//                     const products = orderProducts.filter(
//                         (orderProduct) => orderProduct.orderId === order.id,
//                     );

//                     const total = products.reduce((acc, current) => {
//                         const price = Number(current.priceAtTime);
//                         const discount = Number(current.discountAtTime);

//                         return acc + price * (1 - discount) * current.quantity;
//                     }, 0);

//                     const translations =
//                         product.translations.map<Models.Product.Translation.Base>(
//                             (translation) => ({
//                                 name: translation.name,
//                                 description: translation.description,
//                                 longDescription: translation.longDescription,
//                                 locale: translation.locale,
//                                 specs: translation.specs as Models.Product.Specs.Union[],
//                             }),
//                         );

//                     return {
//                         ...order,
//                         itemCount: orderItemCountMap.get(order.id) || 0,
//                         total: total.toString(),
//                         currency: product.currency,
//                         product: {
//                             id: product.id,
//                             sku: product.sku,
//                             currency: product.currency,
//                             discount: orderProduct.discountAtTime,
//                             fullPrice: orderProduct.priceAtTime,
//                             quantityInInventory: product.quantityInInventory,
//                             reservedQuantity: product.reservedQuantity,
//                             status: product.status,
//                             createdAt: product.createdAt,
//                             updatedAt: product.updatedAt,
//                             mainImage,
//                             translations,
//                         } satisfies ArrayType<Schema["data"]>["product"],
//                     } satisfies ArrayType<Schema["data"]>;
//                 }),
//             ),
//             (parsed) => parsed.filter((item) => item !== undefined),
//         );

//         return {
//             code: "orders-sent",
//             meta: {
//                 page,
//                 pageSize,
//                 total: ordersCount.count,
//                 totalPages: Math.ceil(ordersCount.count / pageSize),
//             },
//             data,
//         };
//     },
// );
