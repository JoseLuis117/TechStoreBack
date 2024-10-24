import Stripe from "stripe";
import { ProductsInterface } from "../../../interfaces/Products.interface";


export class StripeService {
    private stripe = new Stripe('sk_test_51PAKNwHOAHCs9MdpJ1PVlC1U0RRLzU7E0AtUvjUxpxWwd46or7j6APjVeJJIzrVHu8dRs23CLt656wRMgl6aUeD200TR6OsXfF', { typescript: true })

    public async getTotalAmount({ products }: { products: ProductsInterface[] }): Promise<number> {
        const ids = products.map(product => ({ id: product.stripe_product_id, quantity: product.totalInCart }));

        let total_amount: number = 0;
        let currency = 'usd';

        // Obtener precios de los productos de Stripe
        const pricePromises = ids.map(async ({ id, quantity }) => {
            const productPrice = await this.stripe.prices.list({ product: id });
            total_amount += quantity*productPrice.data[0].unit_amount!; // Sumar precios
        });

        // Ejecutar todas las promesas de forma paralela
        await Promise.all(pricePromises);

        return total_amount;
    }

    public async createPaymentIntent({ total_amount, id_customer, delivery_address }: { total_amount: number, id_customer: number, delivery_address: string }) {

        const paymentIntent = await this.stripe.paymentIntents.create({
            amount: total_amount, // Total en centavos
            currency: 'usd',
            metadata: {
                id_customer,
                delivery_address
            },
        });

        return paymentIntent;
    }

    public async getPaymentIntent({ payment_intent }: { payment_intent: string }): Promise<Stripe.Response<Stripe.PaymentIntent>> {
        const paymentIntent = await this.stripe.paymentIntents.retrieve(payment_intent);
        return paymentIntent;
    }
    public async updatePaymentIntent({ order_id, payment_intent }: { order_id: number, payment_intent: string }) {
        await this.stripe.paymentIntents.update(payment_intent, {
            metadata: {
                order_id
            }
        })
    }

}