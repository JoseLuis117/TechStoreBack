import { PrismaRepository } from '../../repository/prismaRepository.signature';
import { ProductsUseCases } from './productsUseCases';
export class ProductsUseCasesImpl implements ProductsUseCases {

    constructor(private prismaRepository: PrismaRepository) { }

    
}