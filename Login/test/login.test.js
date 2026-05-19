import { realizarLogin } from '../src/login.js';
import assert from 'node:assert';

describe('realizarLogin', function () {
  it('Validar retorno de sucesso quando email e senha corretos e credenciais não expiradas', function () {
    
    //Act
    const retornoDaFuncao = realizarLogin('maria@gmail.com', 123456, false);
    //Assert
    assert.equal(retornoDaFuncao, 'Login realizado com sucesso');
  });


  it('Validar mensagem de erro quando credenciais expiradas', function () {

    // Act
    const retornoDaFuncao = realizarLogin('joao@gmail.com', 111111, true);
    //Assert
    assert.equal(retornoDaFuncao, 'Suas credenciais expiraram');
     
    });

    it('Validar mensagem de erro quando a senha não for informada ou for inválida', function () {
    
    // Act
    const retornoDaFuncao = realizarLogin('maria@gmail.com', 0, false);
    //Assert
    assert.equal(retornoDaFuncao, 'Credenciais incorretas');
     
  });


  it('Validar mensagem de erro quando o email não for informado ou for inválido', function () {
    
     // Act
    const retornoDaFuncao = realizarLogin('gmail.com', 123456, false);
    //Assert
    assert.equal(retornoDaFuncao, 'Credenciais incorretas');
  });
});
