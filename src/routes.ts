import type { FastifyInstance, FastifyPluginOptions, FastifyRequest, FastifyReply } from "fastify";
import { CreateCustomerController } from "./controllers/createCustomer.controller.js";
import { ListCustomersController } from "./controllers/listCustomers.controller.js";
import { DeleteCustomerController } from "./controllers/deleteCustomer.controller.js";

export async function routes(fastify: FastifyInstance, options: FastifyPluginOptions) {
    fastify.get("/teste", async (request: FastifyRequest, reply: FastifyReply) => {
        return { ok : true };
    });

    fastify.post("/customer", async (request: FastifyRequest, reply: FastifyReply) => {
            return new CreateCustomerController().handle(request, reply);
        }
    );

    fastify.get("/customers", async (request: FastifyRequest, reply: FastifyReply) => {
            return new ListCustomersController().handle(request, reply);
        }
    );

    fastify.delete("/customer", async (request: FastifyRequest, reply: FastifyReply) => {
            return new DeleteCustomerController().handle(request, reply);
        }
    );
}