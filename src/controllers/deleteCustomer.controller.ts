import type { FastifyRequest, FastifyReply } from "fastify";
import { deleteCustomerService } from "../services/deleteCustomer.service.js";

class DeleteCustomerController {
    async handle(request: FastifyRequest, reply: FastifyReply) {
        const { id } = request.query as { id: string }; 

        const customerService = new deleteCustomerService();

        const customer = await customerService.execute({ id });

        reply.send(customer);
    }
}

export { DeleteCustomerController };