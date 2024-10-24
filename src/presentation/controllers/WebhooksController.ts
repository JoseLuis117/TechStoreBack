
import { PrismaRepository } from "../../domain/repository/prismaRepository.signature";
import { ProductsUseCases } from "../../domain/useCases/products/productsUseCases";
import { ProductService } from "../../domain/services/products/productsService";
import { NextFunction, Request, Response } from "express";
import Stripe from "stripe";

export class WebhooksController {
    constructor(
        private productsUseCases: ProductsUseCases,
        private productsService: ProductService,
        private prismaRepository: PrismaRepository,
        private stripe: Stripe
    ) {
    }
    private endpointSecret = "whsec_6126ef6cf85bcdfadbaed2ac10b4963df0cf2f6275bb7f95a823ec3e66ac232b";

    webhook = async (req: Request, res: Response, next: NextFunction) => {
        let event: any;
        const signature = req.headers['stripe-signature'];
        
        try {
            event = this.stripe.webhooks.constructEvent(
                req.body, 
                signature!,
                this.endpointSecret
            );
        } catch (err) {
            console.log(`⚠️  Webhook signature verification failed.`, err);
            res.sendStatus(400); 
        }


        res.sendStatus(200);

        switch (event.type) {
            case 'payment_intent.succeeded':
                const paymentIntent = event.data.object;
                break;
            case 'payment_method.attached':
                const paymentMethod = event.data.object;
                // Then define and call a method to handle the successful attachment of a PaymentMethod.
                // handlePaymentMethodAttached(paymentMethod);
                break;
            case 'charge.updated':

                break;
            default:
                // Unexpected event type
                break;
        }

        // Return a 200 response to acknowledge receipt of the event
        res.send();
    }
}