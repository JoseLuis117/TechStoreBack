import { PrismaRepository } from "../../repository/prismaRepository.signature";
import { OrderUseCases } from "./orderUseCases";

export class OrderUseCasesImpl implements OrderUseCases{
    constructor(private prismaRepository:PrismaRepository){}
}