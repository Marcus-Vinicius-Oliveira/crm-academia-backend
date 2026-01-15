"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const aluno_service_1 = require("./aluno.service");
const prisma_service_1 = require("../prisma/prisma.service");
describe('AlunoService', () => {
    let service;
    const mockPrismaService = {
        aluno: {
            findMany: jest.fn().mockResolvedValue([]),
        },
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                aluno_service_1.AlunoService,
                {
                    provide: prisma_service_1.PrismaService,
                    useValue: mockPrismaService,
                },
            ],
        }).compile();
        service = module.get(aluno_service_1.AlunoService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
    it('deve retornar alunos', async () => {
        await expect(service.listarTodos()).resolves.toEqual([]);
        expect(mockPrismaService.aluno.findMany).toHaveBeenCalled();
    });
});
