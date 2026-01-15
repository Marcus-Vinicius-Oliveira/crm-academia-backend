"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_service_1 = require("./prisma.service");
describe('PrismaService', () => {
    it('should be instantiated', () => {
        const service = new prisma_service_1.PrismaService();
        expect(service).toBeDefined();
    });
});
