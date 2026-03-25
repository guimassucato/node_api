import prismaClient from "../prisma/index.js";

interface CreateCustomerProps {
    name: string;
    email: string;
}

class CreateCustomerService {
    async execute({ name, email }: CreateCustomerProps){
        console.log("Criando cliente...");

        if (!name || !email) {
            throw new Error("Name and email are required");
        }

        const customer = await prismaClient.customer.create({
            data: {
                name,
                email,
                status: true
            }
        });
        return customer;
    }
}

export { CreateCustomerService };