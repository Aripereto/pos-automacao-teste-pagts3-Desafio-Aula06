// 1) Declare um vetor contendo informações sobre usuários de um site. 
//    Contendo as propriedades: id, nome, email, senha e expirado (boleano, pode ser true ou false). 
//    Adicione ao menos um dos usuarios como expirado sendo true.

const usuarios = [
    {
        id: 1, 
        nome: 'Maria', 
        email: 'maria@gmail.com', 
        senha: 123456,
        expirado: false
    },
    {
        id: 2, 
        nome: 'joao', 
        email: 'joao@gmail.com', 
        senha: 111111,
        expirado: true
    },
    {
        id: 3, 
        nome: 'jose', 
        email: 'jose@gmail.com', 
        senha: 654321,
        expirado: true
       }
];


// 2) Construa uma função para realizar login. 
// Quem usar a função deverá receber uma mensagem dizendo 
// que o login foi realizado com sucesso caso exista um usuário 
// com email e senha iguais aos informados. 
// A função deve dizer que as credenciais expiraram caso expirado for true. 
// A função também tem que dizer que as credenciais estão incorretas caso o 
// email não exista ou a senha esteja incorreta para aquele email.

export function realizarLogin(email, senha) {
         
    for (let i = 0; i < usuarios.length; i++) {
            // Verifica se encontrou o usuário com e-mail e senha corretos
            if (usuarios[i].senha === senha && usuarios[i].email === email) {
            
            // Se achou, checa se a conta dele expirou
            if (usuarios[i].expirado === true) {
                return 'Suas credenciais expiraram';
            }
            
            // Se não expirou, faz o login com sucesso
            return 'Login realizado com sucesso';
        }
    }     
            // Se não encontrou dados válidos, as credenciais estão erradas
            return 'Credenciais incorretas';
}









