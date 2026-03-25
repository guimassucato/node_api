import type { FastifyRequest, FastifyReply } from "fastify";
import { ListCustomerService } from "../services/listCustomer.service.js";

class ListCustomersController {
    async handle(request: FastifyRequest, reply: FastifyReply) {

        const listCustomersService = new ListCustomerService();

        const customers = await listCustomersService.execute();

        reply.send(customers);
    }
}

export { ListCustomersController };