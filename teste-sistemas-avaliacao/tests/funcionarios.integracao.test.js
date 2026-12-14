import { expect, it, beforeAll, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';
import { sequelize } from '../database.js';
import { Funcionario } from '../models/Funcionario.js';

beforeAll(async function () {
    await sequelize.sync();
});

beforeEach(async function () {
    await Funcionario.destroy({ where: {} });
});

afterAll(async function () {
    await Funcionario.destroy({ where: {} });
    await sequelize.close();
});

it('[3 pts] GET /funcionarios retorna uma lista vazia quando não há funcionários', async function () {
    const resposta = await request(app).get('/funcionarios');
    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([]);
});

it('[3 pts] GET /funcionarios retorna funcionários em ordem crescente de ID', async function () {
    const primeiro = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-01', cargo: 'Técnica', setor: 'TI' });
    const segundo = await Funcionario.create({ nome: 'Bruno Alves', cpf: '123.456.789-02', cargo: 'Analista', setor: 'RH' });

    const resposta = await request(app).get('/funcionarios');

    expect(resposta.status).toBe(200);
    expect(resposta.body[0].id).toBe(primeiro.id);
    expect(resposta.body[1].id).toBe(segundo.id);
});

it('[3 pts] GET /funcionarios/:id retorna os dados de um funcionário existente', async function () {
    const funcionario = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-03', cargo: 'Técnica', setor: 'TI' });

    const resposta = await request(app).get('/funcionarios/' + funcionario.id);

    expect(resposta.status).toBe(200);
    expect(resposta.body.id).toBe(funcionario.id);
    expect(resposta.body.nome).toBe('Ana Lima');
});

it('[3 pts] GET /funcionarios/:id retorna 400 quando o ID é inválido', async function () {
    const resposta = await request(app).get('/funcionarios/abc');
    expect(resposta.status).toBe(400);
});

it('[3 pts] GET /funcionarios/:id retorna 404 com mensagem JSON quando o funcionário não existe', async function () {
    const funcionario = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-04', cargo: 'Técnica', setor: 'TI' });
    await Funcionario.destroy({ where: { id: funcionario.id } });

    const resposta = await request(app).get('/funcionarios/' + funcionario.id);
    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe('Funcionário não encontrado.');
});

it('[6 pts] POST /funcionarios cadastra um funcionário com CPF de até 14 caracteres', async function () {
    const dados = { nome: 'Ana Lima', cpf: '123.456.789-00', cargo: 'Técnica', setor: 'TI' };

    const resposta = await request(app).post('/funcionarios').send(dados);

    expect(resposta.status).toBe(201);
    expect(resposta.body.id).toBeTruthy();
    expect(resposta.body.nome).toBe('Ana Lima');
    expect(resposta.body.cpf).toBe('123.456.789-00');
    expect(resposta.body.cargo).toBe('Técnica');
    expect(resposta.body.setor).toBe('TI');
});

it('[4 pts] POST /funcionarios retorna 400 quando CPF tem mais de 14 caracteres ou outro campo tem tipo inválido', async function () {
    const respostaCpf = await request(app).post('/funcionarios').send({ nome: 'Ana', cpf: '123.456.789-000', cargo: 'Técnica', setor: 'TI' });
    const respostaNome = await request(app).post('/funcionarios').send({ nome: 123, cpf: '123.456.789-05', cargo: 'Técnica', setor: 'TI' });

    expect(respostaCpf.status).toBe(400);
    expect(respostaNome.status).toBe(400);
});

it('[4 pts] POST /funcionarios retorna 400 quando um campo obrigatório está ausente ou vazio', async function () {
    const respostaNome = await request(app).post('/funcionarios').send({ cpf: '123.456.789-06', cargo: 'Técnica', setor: 'TI' });
    const respostaSetor = await request(app).post('/funcionarios').send({ nome: 'Ana', cpf: '123.456.789-07', cargo: 'Técnica', setor: '   ' });

    expect(respostaNome.status).toBe(400);
    expect(respostaSetor.status).toBe(400);
});

it('[3 pts] POST /funcionarios retorna 409 quando o CPF já está cadastrado', async function () {
    await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-08', cargo: 'Técnica', setor: 'TI' });

    const resposta = await request(app).post('/funcionarios').send({ nome: 'Ana Souza', cpf: '123.456.789-08', cargo: 'Analista', setor: 'RH' });
    expect(resposta.status).toBe(409);
});

it('[2 pts] POST /funcionarios remove espaços no início e no fim dos textos', async function () {
    const resposta = await request(app).post('/funcionarios').send({ nome: '  Ana Lima  ', cpf: '  123.456.789-09  ', cargo: '  Técnica  ', setor: '  TI  ' });

    expect(resposta.status).toBe(201);
    expect(resposta.body.nome).toBe('Ana Lima');
    expect(resposta.body.cpf).toBe('123.456.789-09');
});

it('[5 pts] PUT /funcionarios/:id atualiza os dados do funcionário', async function () {
    const funcionario = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-10', cargo: 'Técnica', setor: 'TI' });
    const novosDados = { nome: 'Ana Souza', cpf: '123.456.789-10', cargo: 'Analista', setor: 'RH' };

    const resposta = await request(app).put('/funcionarios/' + funcionario.id).send(novosDados);

    expect(resposta.status).toBe(200);
    expect(resposta.body.nome).toBe('Ana Souza');
    expect(resposta.body.cargo).toBe('Analista');
    expect(resposta.body.setor).toBe('RH');
});

it('[4 pts] PUT /funcionarios/:id retorna 400 quando o CPF ultrapassa 14 caracteres', async function () {
    const funcionario = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-11', cargo: 'Técnica', setor: 'TI' });

    const resposta = await request(app).put('/funcionarios/' + funcionario.id).send({ nome: 'Ana Lima', cpf: '123.456.789-111', cargo: 'Técnica', setor: 'TI' });
    expect(resposta.status).toBe(400);
});

it('[3 pts] PUT /funcionarios/:id retorna 409 quando o CPF pertence a outro funcionário', async function () {
    const funcionario1 = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-12', cargo: 'Técnica', setor: 'TI' });
    const funcionario2 = await Funcionario.create({ nome: 'Bruno Alves', cpf: '123.456.789-13', cargo: 'Analista', setor: 'RH' });

    const resposta = await request(app).put('/funcionarios/' + funcionario1.id).send({ nome: 'Ana Lima', cpf: funcionario2.cpf, cargo: 'Técnica', setor: 'TI' });
    expect(resposta.status).toBe(409);
});

it('[2 pts] PUT /funcionarios/:id retorna 400 quando o ID é inválido', async function () {
    const resposta = await request(app).put('/funcionarios/abc').send({ nome: 'Ana', cpf: '123.456.789-14', cargo: 'Técnica', setor: 'TI' });
    expect(resposta.status).toBe(400);
});

it('[2 pts] PUT /funcionarios/:id retorna 404 com mensagem JSON quando o funcionário não existe', async function () {
    const funcionario = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-15', cargo: 'Técnica', setor: 'TI' });
    await Funcionario.destroy({ where: { id: funcionario.id } });

    const resposta = await request(app).put('/funcionarios/' + funcionario.id).send({ nome: 'Ana Lima', cpf: '123.456.789-15', cargo: 'Técnica', setor: 'TI' });
    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe('Funcionário não encontrado.');
});

it('[5 pts] DELETE /funcionarios/:id exclui funcionário e retorna 204 sem corpo', async function () {
    const funcionario = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-16', cargo: 'Técnica', setor: 'TI' });

    const resposta = await request(app).delete('/funcionarios/' + funcionario.id);
    const consulta = await request(app).get('/funcionarios/' + funcionario.id);

    expect(resposta.status).toBe(204);
    expect(resposta.text).toBe('');
    expect(consulta.status).toBe(404);
});

it('[2 pts] DELETE /funcionarios/:id retorna 400 quando o ID é inválido', async function () {
    const resposta = await request(app).delete('/funcionarios/abc');
    expect(resposta.status).toBe(400);
});

it('[3 pts] DELETE /funcionarios/:id retorna 404 com mensagem JSON quando o funcionário não existe', async function () {
    const funcionario = await Funcionario.create({ nome: 'Ana Lima', cpf: '123.456.789-17', cargo: 'Técnica', setor: 'TI' });
    await Funcionario.destroy({ where: { id: funcionario.id } });

    const resposta = await request(app).delete('/funcionarios/' + funcionario.id);
    expect(resposta.status).toBe(404);
    expect(resposta.body.mensagem).toBe('Funcionário não encontrado.');
});


