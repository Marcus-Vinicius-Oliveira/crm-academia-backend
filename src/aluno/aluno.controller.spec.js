"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const aluno_controller_1 = require("./aluno.controller");
const aluno_service_1 = require("./aluno.service");
describe('AlunoController', () => {
    let controller;
    const mockAlunoService = {
        listarTodos: jest.fn().mockReturnValue([]), // Simulação de método real
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [aluno_controller_1.AlunoController],
            providers: [
                {
                    provide: aluno_service_1.AlunoService,
                    useValue: mockAlunoService,
                },
            ],
        }).compile();
        controller = module.get(aluno_controller_1.AlunoController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    it('deve retornar lista de alunos', () => {
        const resultado = controller.listar();
        expect(resultado).toEqual([]);
        expect(mockAlunoService.listarTodos).toHaveBeenCalled();
    });
});
